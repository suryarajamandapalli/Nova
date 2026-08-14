import { findCanonicalBiomarker } from './biomarkerDictionary';
import { cleanRawText, normalizeUnit, parseReferenceRange, parseCleanNumber } from './textNormalizer';

/**
 * Deterministic Clinical Document Parser
 */
export function parseClinicalDocument(rawText) {
  const cleanedText = cleanRawText(rawText);
  const lines = cleanedText.split('\n').map(l => l.trim()).filter(Boolean);

  const patient = extractPatientInfo(lines, cleanedText);
  const laboratory = extractLaboratoryInfo(lines, cleanedText);
  const tests = extractBiomarkers(lines);

  return {
    rawText: cleanedText,
    patient,
    laboratory,
    tests,
    processedAt: new Date().toISOString()
  };
}

/**
 * Extract Patient Information from header lines
 */
function extractPatientInfo(lines, fullText) {
  const patient = {
    name: "",
    age: "",
    gender: "",
    patientId: "",
    collectionDate: "",
    reportDate: "",
    referredBy: ""
  };

  for (const line of lines.slice(0, 35)) {
    // 1. Patient Name
    if (!patient.name) {
      const nameMatch = line.match(/(?:Patient\s*Name|Pt\.?\s*Name|Name|Customer\s*Name)\s*[:\-\s]\s*([A-Za-z\.\s]{2,40})/i);
      if (nameMatch && !nameMatch[1].toLowerCase().includes('report') && !nameMatch[1].toLowerCase().includes('lab')) {
        patient.name = nameMatch[1].replace(/^(Mr|Mrs|Ms|Dr|Master)\.?\s+/i, '').trim();
      }
    }

    // 2. Age & Gender in same line (e.g. "Age / Gender: 34 Y / Male" or "32Y / F")
    if (!patient.age || !patient.gender) {
      const ageGenderMatch = line.match(/(?:Age\s*(?:\/|&)?\s*(?:Sex|Gender)|Age\/Sex)\s*[:\-\s]\s*(\d{1,3})\s*(?:Y|Yrs|Years)?\s*(?:\/|,|-)\s*(Male|Female|M|F|Other)/i);
      if (ageGenderMatch) {
        patient.age = ageGenderMatch[1].trim();
        const g = ageGenderMatch[2].toUpperCase();
        patient.gender = (g === 'M' || g === 'MALE') ? 'Male' : (g === 'F' || g === 'FEMALE') ? 'Female' : 'Other';
      }
    }

    // Age alone
    if (!patient.age) {
      const ageMatch = line.match(/(?:Age)\s*[:\-\s]\s*(\d{1,3})\s*(?:Y|Yrs|Years)?/i);
      if (ageMatch) {
        patient.age = ageMatch[1].trim();
      }
    }

    // Gender alone
    if (!patient.gender) {
      const genderMatch = line.match(/(?:Sex|Gender)\s*[:\-\s]\s*(Male|Female|M|F|Other)/i);
      if (genderMatch) {
        const g = genderMatch[1].toUpperCase();
        patient.gender = (g === 'M' || g === 'MALE') ? 'Male' : (g === 'F' || g === 'FEMALE') ? 'Female' : 'Other';
      }
    }

    // 3. Patient ID / UHID / MRN / Reg No / Sample No
    if (!patient.patientId) {
      const idMatch = line.match(/(?:Patient\s*ID|UHID|PID|Reg\.?\s*No|MRN|Sample\s*(?:ID|No|Barcode))\s*[:\-\s]\s*([A-Za-z0-9\-\/]{3,25})/i);
      if (idMatch) {
        patient.patientId = idMatch[1].trim();
      }
    }

    // 4. Collection Date
    if (!patient.collectionDate) {
      const dateMatch = line.match(/(?:Collection\s*(?:Date|Time)|Sample\s*Date|Collected\s*On)\s*[:\-\s]\s*(\d{1,2}[\/\-\.]\d{1,2}[\/\-\.]\d{2,4}(?:\s+\d{1,2}:\d{2}(?:\s*[AP]M)?)?)/i);
      if (dateMatch) {
        patient.collectionDate = dateMatch[1].trim();
      }
    }

    // 5. Report Date
    if (!patient.reportDate) {
      const rDateMatch = line.match(/(?:Report\s*(?:Date|Time)|Reported\s*On|Date\s*of\s*Report)\s*[:\-\s]\s*(\d{1,2}[\/\-\.]\d{1,2}[\/\-\.]\d{2,4})/i);
      if (rDateMatch) {
        patient.reportDate = rDateMatch[1].trim();
      }
    }

    // 6. Referred By / Doctor
    if (!patient.referredBy) {
      const docMatch = line.match(/(?:Ref\.?\s*By|Referred\s*By|Doctor|Consultant)\s*[:\-\s]\s*(?:Dr\.?)?\s*([A-Za-z\.\s]{3,35})/i);
      if (docMatch && !docMatch[1].toLowerCase().includes('self')) {
        patient.referredBy = `Dr. ${docMatch[1].replace(/^Dr\.?\s+/i, '').trim()}`;
      }
    }
  }

  return patient;
}

/**
 * Extract Laboratory Details from document
 */
function extractLaboratoryInfo(lines, fullText) {
  const laboratory = {
    name: "",
    phone: "",
    address: ""
  };

  // Check top 5 lines for lab name
  for (const line of lines.slice(0, 8)) {
    if (/laboratory|pathology|diagnostics|diagnostic|lab|clinic|hospital|healthcare/i.test(line)) {
      if (!laboratory.name && line.length > 3 && line.length < 60) {
        laboratory.name = line.replace(/^(welcome to|report from)\s+/i, '').trim();
        break;
      }
    }
  }

  return laboratory;
}

/**
 * Extract Biomarker Tests with numeric results, units and reference ranges
 */
function extractBiomarkers(lines) {
  const extracted = [];
  const seenTests = new Set();

  // Typical lab line formats:
  // "Hemoglobin 13.5 g/dL 12.0 - 15.5"
  // "SERUM CREATININE : 0.9 mg/dL (0.6 - 1.2)"
  // "Fasting Blood Glucose 98 mg/dL 70-99"
  // "TSH, 3rd Gen 2.45 uIU/mL 0.40 - 4.50"

  const lineRegex = /^([A-Za-z0-9\s\/\-\,\(\)\.\+]+?)\s*[:\-\t]\s*([<>]?\s*\d+(?:[\.,]\d+)?)\s*([A-Za-z%\/\^\d]+)?\s*(?:\(?\s*([\d\.<>\-\–\s]+(?:to|-|–|<|>)\s*[\d\.]+)\)?)?$/;
  
  // Secondary whitespace delimiter regex:
  // "Hemoglobin    13.5    g/dL    12.0-15.0"
  const spaceRegex = /^([A-Za-z\s\(\)\/\-\.\+]{2,40})\s{2,}([<>]?\s*\d+(?:[\.,]\d+)?)\s*(?:([A-Za-z%\/\^\d]+)\s*)?(.*)$/;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // Skip non-test headers or footers
    if (/^(patient|date|doctor|sample|address|page|signature|report|test\s*name|parameter|reference\s*interval|unit|result)/i.test(line)) {
      continue;
    }

    let rawName = "";
    let rawValue = "";
    let rawUnit = "";
    let rawRange = "";

    const match1 = line.match(lineRegex);
    if (match1) {
      rawName = match1[1];
      rawValue = match1[2];
      rawUnit = match1[3] || "";
      rawRange = match1[4] || "";
    } else {
      const match2 = line.match(spaceRegex);
      if (match2) {
        rawName = match2[1];
        rawValue = match2[2];
        rawUnit = match2[3] || "";
        rawRange = match2[4] || "";
      }
    }

    // If regex didn't catch, try tokenized lookups with biomarker dictionary
    if (!rawName) {
      for (const token of line.split(/[\:\t]/)) {
        const found = findCanonicalBiomarker(token);
        if (found) {
          // Look for numbers in remainder of line
          const numMatch = line.match(/([<>]?\s*\d+(?:[\.,]\d+)?)/);
          if (numMatch) {
            rawName = found.canonicalName;
            rawValue = numMatch[1];
            rawUnit = found.defaultUnit;
            const rangeMatch = line.match(/([\d\.]+\s*(?:-|–|to)\s*[\d\.]+)/);
            if (rangeMatch) rawRange = rangeMatch[1];
            break;
          }
        }
      }
    }

    if (rawName && rawValue) {
      const numericVal = parseCleanNumber(rawValue);
      if (numericVal !== null) {
        const canonical = findCanonicalBiomarker(rawName);
        const nameToUse = canonical ? canonical.canonicalName : rawName.trim();
        const shortNameToUse = canonical ? canonical.shortName : nameToUse;
        const unitToUse = normalizeUnit(rawUnit) || (canonical ? canonical.defaultUnit : '');
        const parsedRange = parseReferenceRange(rawRange);

        if (!seenTests.has(nameToUse.toLowerCase())) {
          seenTests.add(nameToUse.toLowerCase());
          extracted.push({
            id: `test_${extracted.length + 1}_${Date.now()}`,
            name: nameToUse,
            shortName: shortNameToUse,
            category: canonical ? canonical.category : "General Biochemistry",
            value: numericVal,
            unit: unitToUse,
            referenceMin: parsedRange.min,
            referenceMax: parsedRange.max,
            referenceText: parsedRange.text || (parsedRange.min !== null && parsedRange.max !== null ? `${parsedRange.min} - ${parsedRange.max}` : ''),
            status: "Unknown" // Strict requirement: Unknown status, no LLM / rule classification yet
          });
        }
      }
    }
  }

  return extracted;
}
