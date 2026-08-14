/**
 * Text Normalizer for Optical Character Recognition & Clinical Data Cleanliness
 */

// Common unit standardizations
const UNIT_MAP = {
  'mg/dl': 'mg/dL',
  'mg / dl': 'mg/dL',
  'g/dl': 'g/dL',
  'g / dl': 'g/dL',
  'gm/dl': 'g/dL',
  'gm%': 'g/dL',
  'u/l': 'U/L',
  'u / l': 'U/L',
  'iu/l': 'IU/L',
  'uiu/ml': 'uIU/mL',
  'uu/ml': 'uIU/mL',
  'ng/ml': 'ng/mL',
  'ng / ml': 'ng/mL',
  'pg/ml': 'pg/mL',
  'pg / ml': 'pg/mL',
  'ug/dl': 'ug/dL',
  'mcg/dl': 'ug/dL',
  'mmol/l': 'mmol/L',
  'mEq/l': 'mmol/L',
  'fl': 'fL',
  'pg': 'pg',
  'mm/hr': 'mm/hr',
  'mm/1st hr': 'mm/hr',
  '%': '%',
  'percent': '%',
  '/cumm': '/mcL',
  '/cmm': '/mcL',
  'cumm': '/mcL',
  '/mcl': '/mcL',
  'lakhs/cumm': 'lakhs/mcL',
  'mil/cumm': 'million/mcL'
};

/**
 * Clean up raw OCR line breaks and excessive whitespace
 */
export function cleanRawText(rawText) {
  if (!rawText) return '';
  return rawText
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .replace(/\t/g, ' ')
    .replace(/[ ]{2,}/g, ' ')
    .trim();
}

/**
 * Standardize clinical units
 */
export function normalizeUnit(rawUnit) {
  if (!rawUnit) return '';
  const cleaned = rawUnit.toLowerCase().trim();
  return UNIT_MAP[cleaned] || rawUnit.trim();
}

/**
 * Parse numeric reference ranges (e.g., "12.0 - 15.5", "< 200", ">= 40", "0.6 to 1.2")
 */
export function parseReferenceRange(rangeStr) {
  if (!rangeStr || typeof rangeStr !== 'string') {
    return { min: null, max: null, text: '' };
  }

  const cleaned = rangeStr.trim();

  // Pattern 1: "12.0 - 15.5" or "12.0 to 15.5" or "12.0 – 15.5"
  const rangeMatch = cleaned.match(/([\d\.]+)\s*(?:-|–|to)\s*([\d\.]+)/i);
  if (rangeMatch) {
    const min = parseFloat(rangeMatch[1]);
    const max = parseFloat(rangeMatch[2]);
    return {
      min: isNaN(min) ? null : min,
      max: isNaN(max) ? null : max,
      text: `${min} - ${max}`
    };
  }

  // Pattern 2: "< 200" or "<= 200" or "Less than 200"
  const lessMatch = cleaned.match(/(?:<|<=|less than|up to)\s*([\d\.]+)/i);
  if (lessMatch) {
    const max = parseFloat(lessMatch[1]);
    return {
      min: null,
      max: isNaN(max) ? null : max,
      text: `< ${max}`
    };
  }

  // Pattern 3: "> 40" or ">= 40" or "Greater than 40"
  const greaterMatch = cleaned.match(/(?:>|>=|greater than)\s*([\d\.]+)/i);
  if (greaterMatch) {
    const min = parseFloat(greaterMatch[1]);
    return {
      min: isNaN(min) ? null : min,
      max: null,
      text: `> ${min}`
    };
  }

  return { min: null, max: null, text: cleaned };
}

/**
 * Extract clean float value, repairing common OCR digit noise
 */
export function parseCleanNumber(valStr) {
  if (typeof valStr === 'number') return valStr;
  if (!valStr) return null;

  // Replace comma decimal with dot (e.g. 12,5 -> 12.5)
  const sanitized = valStr
    .toString()
    .replace(/,/g, '.')
    .replace(/[^\d\.]/g, '')
    .trim();

  const num = parseFloat(sanitized);
  return isNaN(num) ? null : num;
}
