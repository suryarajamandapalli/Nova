import { matchClinicalDictionary } from './clinicalDictionary';
import { parseCleanNumber, parseReferenceRange, normalizeUnit } from './textNormalizer';

/**
 * Enterprise Table Grid & Column Boundary Detector
 */
export function detectTableAndExtractRows(pageData) {
  const { lines, pageWidth, pageHeight, pageNum } = pageData;
  if (!lines || lines.length === 0) return { patient: {}, laboratory: {}, rows: [] };

  // Step 1: Segregate Patient Demographics in Header area
  const { patient, laboratory, tableStartIndex } = extractHeaderMetadata(lines);

  // Step 2: Search for Column Header Row
  const columnGrid = findColumnGridBoundaries(lines, tableStartIndex, pageWidth);

  // Step 3: Extract Rows using Column Grid Boundaries
  const extractedRows = [];

  const startIndex = columnGrid ? columnGrid.headerLineIndex + 1 : tableStartIndex;

  for (let i = startIndex; i < lines.length; i++) {
    const line = lines[i];

    // Skip footer stamps, doctor signatures, notes
    if (/^(end of report|page \d|verified by|pathologist|microbiologist|technician|disclaimer|note:|interpretation|comments)/i.test(line.text)) {
      continue;
    }

    let parsedRow = null;

    if (columnGrid) {
      // Parse with Column Boundaries
      parsedRow = parseRowWithColumns(line, columnGrid, pageNum);
    } else {
      // Parse with Spatial Proximity
      parsedRow = parseRowWithSpatialTokens(line, pageNum);
    }

    if (parsedRow && parsedRow.parameter && parsedRow.value !== null) {
      extractedRows.push(parsedRow);
    }
  }

  return {
    patient,
    laboratory,
    rows: extractedRows
  };
}

/**
 * Locate Table Columns (Parameter, Result, Unit, Reference)
 */
function findColumnGridBoundaries(lines, startIndex, pageWidth) {
  for (let i = startIndex; i < Math.min(lines.length, startIndex + 15); i++) {
    const line = lines[i];
    const text = line.text.toLowerCase();

    // Check if line looks like a table header
    const hasParamHeader = /test|investigation|parameter|examination|profile/i.test(text);
    const hasResultHeader = /result|value|observed|findings/i.test(text);

    if (hasParamHeader && hasResultHeader) {
      // Locate token X coordinates
      let paramX = 0;
      let resultX = pageWidth * 0.45;
      let unitX = pageWidth * 0.62;
      let refX = pageWidth * 0.78;

      for (const token of line.tokens) {
        const tStr = token.str.toLowerCase();
        if (/test|investigation|parameter/i.test(tStr)) {
          paramX = token.x;
        } else if (/result|observed|value/i.test(tStr)) {
          resultX = token.x;
        } else if (/unit|units/i.test(tStr)) {
          unitX = token.x;
        } else if (/reference|interval|biological|range|normal/i.test(tStr)) {
          refX = token.x;
        }
      }

      // Ensure sensible column ordering
      if (resultX <= paramX) resultX = paramX + 180;
      if (unitX <= resultX) unitX = resultX + 70;
      if (refX <= unitX) refX = unitX + 70;

      return {
        headerLineIndex: i,
        paramBounds: { min: 0, max: resultX - 10 },
        resultBounds: { min: resultX - 25, max: unitX - 10 },
        unitBounds: { min: unitX - 15, max: refX - 10 },
        refBounds: { min: refX - 20, max: pageWidth }
      };
    }
  }

  return null;
}

/**
 * Parse a row using exact Column Bounding intervals
 */
function parseRowWithColumns(line, grid, pageNum) {
  const paramTokens = [];
  const resultTokens = [];
  const unitTokens = [];
  const refTokens = [];

  for (const token of line.tokens) {
    const midX = token.x + token.width * 0.5;

    if (midX < grid.paramBounds.max) {
      paramTokens.push(token);
    } else if (midX >= grid.resultBounds.min && midX < grid.resultBounds.max) {
      resultTokens.push(token);
    } else if (midX >= grid.unitBounds.min && midX < grid.unitBounds.max) {
      unitTokens.push(token);
    } else if (midX >= grid.refBounds.min) {
      refTokens.push(token);
    }
  }

  const rawParamStr = paramTokens.map(t => t.str).join(' ').trim();
  const rawResultStr = resultTokens.map(t => t.str).join(' ').trim();
  const rawUnitStr = unitTokens.map(t => t.str).join(' ').trim();
  const rawRefStr = refTokens.map(t => t.str).join(' ').trim();

  if (!rawParamStr || !rawResultStr) return null;

  const matchedDict = matchClinicalDictionary(rawParamStr);
  if (!matchedDict) return null;

  // Extract clean number strictly from the RESULT column
  const numVal = parseCleanNumber(rawResultStr);
  if (numVal === null) return null;

  // Calculate bounding box for PDF highlighting
  const valueToken = resultTokens[0] || line.tokens[0];
  const highlightBox = {
    x: valueToken.x - 2,
    y: valueToken.y - 2,
    width: (resultTokens[resultTokens.length - 1]?.x || valueToken.x) + (resultTokens[resultTokens.length - 1]?.width || 30) - valueToken.x + 4,
    height: valueToken.height + 4,
    page: pageNum,
    pageWidth: line.pageWidth,
    pageHeight: line.pageHeight
  };

  const unit = normalizeUnit(rawUnitStr) || matchedDict.defaultUnit;
  const ref = parseReferenceRange(rawRefStr);

  return {
    rawName: rawParamStr,
    canonicalName: matchedDict.canonicalName,
    shortName: matchedDict.shortName,
    category: matchedDict.category,
    value: numVal,
    unit: unit,
    referenceText: ref.text || rawRefStr,
    referenceMin: ref.min,
    referenceMax: ref.max,
    sourceText: line.text,
    highlightBox,
    dictEntry: matchedDict
  };
}

/**
 * Parse a row with spatial token layout (when explicit column headers are absent)
 */
function parseRowWithSpatialTokens(line, pageNum) {
  const text = line.text;

  // Find if line starts with or contains a known clinical parameter
  let foundDict = null;
  let paramStr = '';
  let restTokens = [];

  for (let len = Math.min(line.tokens.length, 5); len >= 1; len--) {
    const candidate = line.tokens.slice(0, len).map(t => t.str).join(' ');
    const dict = matchClinicalDictionary(candidate);
    if (dict) {
      foundDict = dict;
      paramStr = candidate;
      restTokens = line.tokens.slice(len);
      break;
    }
  }

  if (!foundDict || restTokens.length === 0) return null;

  // Look for numeric result in restTokens
  let valueToken = null;
  let valIndex = -1;

  for (let i = 0; i < restTokens.length; i++) {
    const token = restTokens[i];
    const num = parseCleanNumber(token.str);
    if (num !== null) {
      valueToken = token;
      valIndex = i;
      break;
    }
  }

  if (!valueToken || valIndex === -1) return null;

  const numVal = parseCleanNumber(valueToken.str);
  const remainingTokens = restTokens.slice(valIndex + 1);

  // Unit and reference from trailing tokens
  let unit = foundDict.defaultUnit;
  let refText = '';

  if (remainingTokens.length > 0) {
    const unitCandidate = remainingTokens[0].str;
    if (/[a-zA-Z%\/]/.test(unitCandidate)) {
      unit = normalizeUnit(unitCandidate) || unit;
      refText = remainingTokens.slice(1).map(t => t.str).join(' ');
    } else {
      refText = remainingTokens.map(t => t.str).join(' ');
    }
  }

  const ref = parseReferenceRange(refText);

  const highlightBox = {
    x: valueToken.x - 2,
    y: valueToken.y - 2,
    width: valueToken.width + 4,
    height: valueToken.height + 4,
    page: pageNum,
    pageWidth: line.pageWidth,
    pageHeight: line.pageHeight
  };

  return {
    rawName: paramStr,
    canonicalName: foundDict.canonicalName,
    shortName: foundDict.shortName,
    category: foundDict.category,
    value: numVal,
    unit: unit,
    referenceText: ref.text || refText,
    referenceMin: ref.min,
    referenceMax: ref.max,
    sourceText: line.text,
    highlightBox,
    dictEntry: foundDict
  };
}

/**
 * Extract Patient Demographics & Lab header from lines before table
 */
function extractHeaderMetadata(lines) {
  const patient = {
    name: "",
    age: "",
    gender: "",
    patientId: "",
    collectionDate: "",
    reportDate: "",
    referredBy: ""
  };

  const laboratory = {
    name: ""
  };

  let tableStartIndex = 0;

  for (let i = 0; i < Math.min(lines.length, 30); i++) {
    const line = lines[i];
    const text = line.text;

    // Detect when table starts
    if (/test|investigation|parameter|observed|findings/i.test(text) && /result|value|unit|reference/i.test(text)) {
      tableStartIndex = i;
      break;
    }

    // Patient Name
    if (!patient.name) {
      const m = text.match(/(?:Patient\s*Name|Pt\.?\s*Name|Name|Customer\s*Name)\s*[:\-\s]\s*([A-Za-z\.\s]{2,40})/i);
      if (m && !/lab|hospital|report|diagnostic/i.test(m[1])) {
        patient.name = m[1].replace(/^(Mr|Mrs|Ms|Dr|Master)\.?\s+/i, '').trim();
      }
    }

    // Age / Gender
    if (!patient.age || !patient.gender) {
      const ag = text.match(/(?:Age\s*(?:\/|&)?\s*(?:Sex|Gender)|Age\/Sex)\s*[:\-\s]\s*(\d{1,3})\s*(?:Y|Yrs|Years)?\s*(?:\/|,|-)\s*(Male|Female|M|F|Other)/i);
      if (ag) {
        patient.age = ag[1].trim();
        const g = ag[2].toUpperCase();
        patient.gender = (g === 'M' || g === 'MALE') ? 'Male' : (g === 'F' || g === 'FEMALE') ? 'Female' : 'Other';
      }
    }

    // Patient ID / Barcode / Reg No
    if (!patient.patientId) {
      const idm = text.match(/(?:Patient\s*ID|UHID|PID|Reg\.?\s*No|MRN|Sample\s*(?:ID|No|Barcode))\s*[:\-\s]\s*([A-Za-z0-9\-\/]{3,25})/i);
      if (idm) {
        patient.patientId = idm[1].trim();
      }
    }

    // Collection Date
    if (!patient.collectionDate) {
      const dm = text.match(/(?:Collection\s*(?:Date|Time)|Sample\s*Date|Collected\s*On)\s*[:\-\s]\s*(\d{1,2}[\/\-\.]\d{1,2}[\/\-\.]\d{2,4})/i);
      if (dm) patient.collectionDate = dm[1].trim();
    }

    // Report Date
    if (!patient.reportDate) {
      const rm = text.match(/(?:Report\s*(?:Date|Time)|Reported\s*On|Date\s*of\s*Report)\s*[:\-\s]\s*(\d{1,2}[\/\-\.]\d{1,2}[\/\-\.]\d{2,4})/i);
      if (rm) patient.reportDate = rm[1].trim();
    }

    // Referring Doctor
    if (!patient.referredBy) {
      const docm = text.match(/(?:Ref\.?\s*By|Referred\s*By|Doctor|Consultant)\s*[:\-\s]\s*(?:Dr\.?)?\s*([A-Za-z\.\s]{3,35})/i);
      if (docm && !/self/i.test(docm[1])) {
        patient.referredBy = `Dr. ${docm[1].replace(/^Dr\.?\s+/i, '').trim()}`;
      }
    }

    // Laboratory Name
    if (!laboratory.name && /laboratory|pathology|diagnostics|diagnostic|lab|clinic|hospital/i.test(text) && text.length < 60) {
      laboratory.name = text.replace(/^(welcome to|report from)\s+/i, '').trim();
    }
  }

  return { patient, laboratory, tableStartIndex };
}
