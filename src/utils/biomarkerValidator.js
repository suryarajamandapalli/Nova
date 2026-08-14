/**
 * Strict Clinical & Physiological Validation Engine
 */
export function validateAndScoreBiomarker(extractedRow) {
  const { dictEntry, value, unit, rawName } = extractedRow;

  if (!dictEntry || value === null || isNaN(value)) {
    return {
      isValid: false,
      confidence: 0,
      rejectionReason: "No clinical dictionary match or invalid numeric value."
    };
  }

  // 1. PHYSIOLOGICAL BOUNDARY CHECK
  const physMin = dictEntry.physMin;
  const physMax = dictEntry.physMax;

  if (value < physMin || value > physMax) {
    return {
      isValid: false,
      confidence: 0,
      rejectionReason: `Value ${value} is outside human physiological plausibility range (${physMin} - ${physMax} ${dictEntry.defaultUnit}). Rejected to prevent erroneous extraction.`
    };
  }

  // 2. DETERMINISTIC CONFIDENCE SCORING
  let confidence = 50; // Base score for spatial match

  // Name match quality
  const isExactAlias = dictEntry.aliases.some(
    a => a.toLowerCase() === rawName.toLowerCase().trim()
  );
  if (isExactAlias) {
    confidence += 25;
  } else {
    confidence += 15;
  }

  // Unit match quality
  if (unit) {
    const isStandardUnit = dictEntry.defaultUnit.toLowerCase() === unit.toLowerCase() ||
      (dictEntry.unitAliases && dictEntry.unitAliases.some(u => u.toLowerCase() === unit.toLowerCase()));
    if (isStandardUnit) {
      confidence += 15;
    } else {
      confidence += 5;
    }
  }

  // Reference range detected
  if (extractedRow.referenceText && extractedRow.referenceText.trim()) {
    confidence += 10;
  }

  confidence = Math.min(100, Math.max(0, confidence));

  return {
    isValid: true,
    confidence,
    rejectionReason: null
  };
}

/**
 * Filter and finalize extracted table rows
 */
export function finalizeClinicalBiomarkers(rawRows) {
  const validBiomarkers = [];
  const seenCanonical = new Set();

  for (const row of rawRows) {
    const validation = validateAndScoreBiomarker(row);

    // Completely drop invalid / impossible values
    if (!validation.isValid) {
      console.warn(`[Biomarker Validator] Dropped ${row.canonicalName}: ${validation.rejectionReason}`);
      continue;
    }

    // De-duplicate if same parameter was extracted multiple times
    const key = row.canonicalName.toLowerCase();
    if (seenCanonical.has(key)) {
      continue;
    }
    seenCanonical.add(key);

    validBiomarkers.push({
      id: `bio_${validBiomarkers.length + 1}_${Date.now()}`,
      name: row.canonicalName,
      shortName: row.shortName,
      category: row.category,
      value: row.value,
      unit: row.unit,
      referenceText: row.referenceText || '',
      referenceMin: row.referenceMin !== undefined ? row.referenceMin : null,
      referenceMax: row.referenceMax !== undefined ? row.referenceMax : null,
      confidence: validation.confidence,
      sourceText: row.sourceText,
      highlightBox: row.highlightBox,
      status: "Unknown", // Strict requirement: Status is Unknown (no LLM / diagnosis classification)
      isConfirmed: false
    });
  }

  return validBiomarkers;
}
