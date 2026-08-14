import { extractSpatialPDFData } from './pdfSpatialExtractor';
import { runOpticalCharacterRecognition } from './ocrEngine';
import { detectTableAndExtractRows } from './tableGridDetector';
import { finalizeClinicalBiomarkers } from './biomarkerValidator';
import { parseClinicalDocument } from './clinicalParser';

/**
 * Production-Grade Clinical Document Intelligence Pipeline
 */
export async function executeClinicalExtractionPipeline(file, onProgress) {
  const isPDF = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');

  let patient = {
    name: "",
    age: "",
    gender: "",
    patientId: "",
    collectionDate: "",
    reportDate: "",
    referredBy: ""
  };
  let laboratory = { name: "" };
  let rawExtractedRows = [];
  let fullRawText = "";
  const pageImages = [];

  if (isPDF) {
    // 1. Spatial Vector PDF Extraction
    if (onProgress) onProgress({ stage: "Extracting 2D Vector Layout...", step: 1 });
    const spatialResult = await extractSpatialPDFData(file, onProgress);

    for (const page of spatialResult.pages) {
      pageImages.push({
        pageNum: page.pageNum,
        dataUrl: page.renderedImage,
        width: page.pageWidth,
        height: page.pageHeight
      });

      const pageText = page.lines.map(l => l.text).join('\n');
      fullRawText += `\n--- Page ${page.pageNum} ---\n` + pageText;

      if (!spatialResult.isScanned) {
        // Table & Column Grid Extraction
        if (onProgress) onProgress({ stage: `Analyzing Table Boundaries (Page ${page.pageNum})...`, step: 2 });
        const tableResult = detectTableAndExtractRows(page);

        // Merge patient metadata if found
        patient = {
          name: patient.name || tableResult.patient.name,
          age: patient.age || tableResult.patient.age,
          gender: patient.gender || tableResult.patient.gender,
          patientId: patient.patientId || tableResult.patient.patientId,
          collectionDate: patient.collectionDate || tableResult.patient.collectionDate,
          reportDate: patient.reportDate || tableResult.patient.reportDate,
          referredBy: patient.referredBy || tableResult.patient.referredBy
        };

        if (!laboratory.name && tableResult.laboratory.name) {
          laboratory.name = tableResult.laboratory.name;
        }

        rawExtractedRows.push(...tableResult.rows);
      }
    }

    // If scanned PDF, fallback to OCR
    if (spatialResult.isScanned || rawExtractedRows.length === 0) {
      if (onProgress) onProgress({ stage: "Scanned PDF detected. Running OCR...", step: 2 });
      
      const fallbackResult = parseClinicalDocument(fullRawText);
      patient = fallbackResult.patient;
      laboratory = fallbackResult.laboratory;
      rawExtractedRows = fallbackResult.tests.map(t => ({
        rawName: t.name,
        canonicalName: t.name,
        shortName: t.shortName,
        category: t.category,
        value: t.value,
        unit: t.unit,
        referenceText: t.referenceText,
        sourceText: `${t.name}: ${t.value} ${t.unit}`,
        highlightBox: null,
        dictEntry: {
          canonicalName: t.name,
          shortName: t.shortName,
          category: t.category,
          defaultUnit: t.unit,
          physMin: 0.01,
          physMax: 1000000,
          aliases: [t.name.toLowerCase()]
        }
      }));
    }

  } else {
    // Image OCR Pipeline
    if (onProgress) onProgress({ stage: "Running OCR on Clinical Image...", step: 1 });
    const ocrResult = await runOpticalCharacterRecognition(file, (p) => {
      if (onProgress) onProgress({ stage: `OCR Recognition (${p.progress || 0}%)...`, step: 1 });
    });

    fullRawText = ocrResult.text;
    const parsed = parseClinicalDocument(ocrResult.text);
    patient = parsed.patient;
    laboratory = parsed.laboratory;
    
    rawExtractedRows = parsed.tests.map(t => ({
      rawName: t.name,
      canonicalName: t.name,
      shortName: t.shortName,
      category: t.category,
      value: t.value,
      unit: t.unit,
      referenceText: t.referenceText,
      sourceText: `${t.name}: ${t.value} ${t.unit}`,
      highlightBox: null,
      dictEntry: {
        canonicalName: t.name,
        shortName: t.shortName,
        category: t.category,
        defaultUnit: t.unit,
        physMin: 0.01,
        physMax: 1000000,
        aliases: [t.name.toLowerCase()]
      }
    }));
  }

  // Finalize with Physiological Validation Engine
  if (onProgress) onProgress({ stage: "Enforcing Physiological Validation Rules...", step: 3 });
  const validatedTests = finalizeClinicalBiomarkers(rawExtractedRows);

  return {
    rawText: fullRawText,
    patient,
    laboratory,
    tests: validatedTests,
    pageImages,
    processedAt: new Date().toISOString()
  };
}
