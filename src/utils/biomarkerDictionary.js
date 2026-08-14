/**
 * Comprehensive Clinical Biomarker Dictionary for Parameter Canonicalization
 */
export const BIOMARKER_DICTIONARY = [
  // --- Complete Blood Count (CBC) & Hematology ---
  {
    canonicalName: "Hemoglobin",
    shortName: "Hb",
    category: "Hematology",
    defaultUnit: "g/dL",
    aliases: ["hemoglobin", "haemoglobin", "hb", "hgb", "s. hemoglobin", "blood hb"]
  },
  {
    canonicalName: "RBC Count",
    shortName: "RBC",
    category: "Hematology",
    defaultUnit: "million/mcL",
    aliases: ["rbc", "rbc count", "total rbc", "red blood cell count", "red blood cells", "total erythrocyte count"]
  },
  {
    canonicalName: "WBC Count",
    shortName: "WBC",
    category: "Hematology",
    defaultUnit: "/mcL",
    aliases: ["wbc", "wbc count", "total wbc", "white blood cell count", "total leukocyte count", "tlc", "leukocytes"]
  },
  {
    canonicalName: "Platelet Count",
    shortName: "Platelets",
    category: "Hematology",
    defaultUnit: "lakhs/mcL",
    aliases: ["platelet count", "platelets", "plt", "total platelets", "thrombocyte count"]
  },
  {
    canonicalName: "Hematocrit (PCV)",
    shortName: "HCT / PCV",
    category: "Hematology",
    defaultUnit: "%",
    aliases: ["pcv", "packed cell volume", "hematocrit", "hct"]
  },
  {
    canonicalName: "Mean Corpuscular Volume",
    shortName: "MCV",
    category: "Hematology",
    defaultUnit: "fL",
    aliases: ["mcv", "mean corpuscular volume"]
  },
  {
    canonicalName: "Mean Corpuscular Hemoglobin",
    shortName: "MCH",
    category: "Hematology",
    defaultUnit: "pg",
    aliases: ["mch", "mean corpuscular hemoglobin", "mean corpuscular haemoglobin"]
  },
  {
    canonicalName: "MCHC",
    shortName: "MCHC",
    category: "Hematology",
    defaultUnit: "g/dL",
    aliases: ["mchc", "mean corpuscular hemoglobin concentration", "mean corpuscular haemoglobin concentration"]
  },
  {
    canonicalName: "ESR",
    shortName: "ESR",
    category: "Hematology",
    defaultUnit: "mm/hr",
    aliases: ["esr", "erythrocyte sedimentation rate", "esr (westergren)"]
  },
  {
    canonicalName: "Neutrophils",
    shortName: "Neutrophils",
    category: "Hematology",
    defaultUnit: "%",
    aliases: ["neutrophils", "neutrophil", "segs", "segmented neutrophils", "polymorphs"]
  },
  {
    canonicalName: "Lymphocytes",
    shortName: "Lymphocytes",
    category: "Hematology",
    defaultUnit: "%",
    aliases: ["lymphocytes", "lymphocyte", "lymphs"]
  },
  {
    canonicalName: "Eosinophils",
    shortName: "Eosinophils",
    category: "Hematology",
    defaultUnit: "%",
    aliases: ["eosinophils", "eosinophil", "eos"]
  },
  {
    canonicalName: "Monocytes",
    shortName: "Monocytes",
    category: "Hematology",
    defaultUnit: "%",
    aliases: ["monocytes", "monocyte", "monos"]
  },
  {
    canonicalName: "Basophils",
    shortName: "Basophils",
    category: "Hematology",
    defaultUnit: "%",
    aliases: ["basophils", "basophil"]
  },

  // --- Metabolic & Glucose ---
  {
    canonicalName: "Fasting Blood Glucose",
    shortName: "FBS",
    category: "Metabolic",
    defaultUnit: "mg/dL",
    aliases: ["fasting blood glucose", "fasting blood sugar", "fbs", "glucose fasting", "glucose, fasting", "fasting glucose", "blood sugar fasting"]
  },
  {
    canonicalName: "Postprandial Blood Glucose",
    shortName: "PPBS",
    category: "Metabolic",
    defaultUnit: "mg/dL",
    aliases: ["postprandial blood glucose", "postprandial blood sugar", "ppbs", "glucose pp", "glucose post prandial", "blood sugar pp", "post prandial glucose"]
  },
  {
    canonicalName: "Random Blood Glucose",
    shortName: "RBS",
    category: "Metabolic",
    defaultUnit: "mg/dL",
    aliases: ["random blood glucose", "random blood sugar", "rbs", "glucose random", "blood glucose random"]
  },
  {
    canonicalName: "HbA1c",
    shortName: "HbA1c",
    category: "Metabolic",
    defaultUnit: "%",
    aliases: ["hba1c", "glycated hemoglobin", "glycosylated hemoglobin", "hemoglobin a1c", "glycated hb"]
  },

  // --- Lipid Profile ---
  {
    canonicalName: "Total Cholesterol",
    shortName: "Cholesterol",
    category: "Lipid Profile",
    defaultUnit: "mg/dL",
    aliases: ["total cholesterol", "serum cholesterol", "cholesterol total", "s. cholesterol", "cholesterol"]
  },
  {
    canonicalName: "HDL Cholesterol",
    shortName: "HDL",
    category: "Lipid Profile",
    defaultUnit: "mg/dL",
    aliases: ["hdl cholesterol", "hdl-c", "hdl", "high density lipoprotein", "serum hdl"]
  },
  {
    canonicalName: "LDL Cholesterol",
    shortName: "LDL",
    category: "Lipid Profile",
    defaultUnit: "mg/dL",
    aliases: ["ldl cholesterol", "ldl-c", "ldl", "low density lipoprotein", "calculated ldl", "direct ldl"]
  },
  {
    canonicalName: "Triglycerides",
    shortName: "TG",
    category: "Lipid Profile",
    defaultUnit: "mg/dL",
    aliases: ["triglycerides", "serum triglycerides", "tg", "triglyceride", "s. triglycerides"]
  },
  {
    canonicalName: "VLDL Cholesterol",
    shortName: "VLDL",
    category: "Lipid Profile",
    defaultUnit: "mg/dL",
    aliases: ["vldl cholesterol", "vldl-c", "vldl", "very low density lipoprotein"]
  },
  {
    canonicalName: "Non-HDL Cholesterol",
    shortName: "Non-HDL",
    category: "Lipid Profile",
    defaultUnit: "mg/dL",
    aliases: ["non-hdl cholesterol", "non hdl cholesterol", "non-hdl"]
  },

  // --- Kidney Function Test (KFT / RFT) ---
  {
    canonicalName: "Serum Creatinine",
    shortName: "Creatinine",
    category: "Kidney Function",
    defaultUnit: "mg/dL",
    aliases: ["serum creatinine", "creatinine", "s. creatinine", "creatinine serum"]
  },
  {
    canonicalName: "Blood Urea Nitrogen",
    shortName: "BUN",
    category: "Kidney Function",
    defaultUnit: "mg/dL",
    aliases: ["blood urea nitrogen", "bun", "urea", "blood urea", "serum urea"]
  },
  {
    canonicalName: "Uric Acid",
    shortName: "Uric Acid",
    category: "Kidney Function",
    defaultUnit: "mg/dL",
    aliases: ["uric acid", "serum uric acid", "s. uric acid"]
  },
  {
    canonicalName: "eGFR",
    shortName: "eGFR",
    category: "Kidney Function",
    defaultUnit: "mL/min/1.73m2",
    aliases: ["egfr", "estimated gfr", "glomerular filtration rate", "gfr"]
  },

  // --- Liver Function Test (LFT) ---
  {
    canonicalName: "Total Bilirubin",
    shortName: "Bilirubin Total",
    category: "Liver Function",
    defaultUnit: "mg/dL",
    aliases: ["total bilirubin", "bilirubin total", "serum bilirubin total", "s. bilirubin total", "bilirubin (total)"]
  },
  {
    canonicalName: "Direct Bilirubin",
    shortName: "Bilirubin Direct",
    category: "Liver Function",
    defaultUnit: "mg/dL",
    aliases: ["direct bilirubin", "bilirubin direct", "conjugated bilirubin", "s. bilirubin direct"]
  },
  {
    canonicalName: "SGOT (AST)",
    shortName: "SGOT / AST",
    category: "Liver Function",
    defaultUnit: "U/L",
    aliases: ["sgot", "ast", "aspartate aminotransferase", "sgot/ast", "aspartate transaminase", "sgot (ast)"]
  },
  {
    canonicalName: "SGPT (ALT)",
    shortName: "SGPT / ALT",
    category: "Liver Function",
    defaultUnit: "U/L",
    aliases: ["sgpt", "alt", "alanine aminotransferase", "sgpt/alt", "alanine transaminase", "sgpt (alt)"]
  },
  {
    canonicalName: "Alkaline Phosphatase",
    shortName: "ALP",
    category: "Liver Function",
    defaultUnit: "U/L",
    aliases: ["alkaline phosphatase", "alp", "serum alkaline phosphatase", "alk phos"]
  },
  {
    canonicalName: "Total Protein",
    shortName: "Total Protein",
    category: "Liver Function",
    defaultUnit: "g/dL",
    aliases: ["total protein", "serum total protein", "protein total", "s. protein"]
  },
  {
    canonicalName: "Serum Albumin",
    shortName: "Albumin",
    category: "Liver Function",
    defaultUnit: "g/dL",
    aliases: ["serum albumin", "albumin", "s. albumin"]
  },
  {
    canonicalName: "Serum Globulin",
    shortName: "Globulin",
    category: "Liver Function",
    defaultUnit: "g/dL",
    aliases: ["serum globulin", "globulin", "s. globulin"]
  },
  {
    canonicalName: "A/G Ratio",
    shortName: "A/G Ratio",
    category: "Liver Function",
    defaultUnit: "ratio",
    aliases: ["a/g ratio", "albumin/globulin ratio", "albumin globulin ratio", "ag ratio"]
  },
  {
    canonicalName: "Gamma-GT",
    shortName: "GGT",
    category: "Liver Function",
    defaultUnit: "U/L",
    aliases: ["gamma-gt", "ggt", "gamma glutamyl transferase", "ggtp"]
  },

  // --- Thyroid Function (TFT) ---
  {
    canonicalName: "TSH",
    shortName: "TSH",
    category: "Thyroid",
    defaultUnit: "uIU/mL",
    aliases: ["tsh", "thyroid stimulating hormone", "tsh 3rd generation", "s. tsh", "ultrasensitive tsh"]
  },
  {
    canonicalName: "Total T3",
    shortName: "T3",
    category: "Thyroid",
    defaultUnit: "ng/dL",
    aliases: ["total t3", "t3", "triiodothyronine", "serum t3", "total triiodothyronine"]
  },
  {
    canonicalName: "Total T4",
    shortName: "T4",
    category: "Thyroid",
    defaultUnit: "ug/dL",
    aliases: ["total t4", "t4", "thyroxine", "serum t4", "total thyroxine"]
  },
  {
    canonicalName: "Free T3",
    shortName: "FT3",
    category: "Thyroid",
    defaultUnit: "pg/mL",
    aliases: ["free t3", "ft3", "free triiodothyronine"]
  },
  {
    canonicalName: "Free T4",
    shortName: "FT4",
    category: "Thyroid",
    defaultUnit: "ng/dL",
    aliases: ["free t4", "ft4", "free thyroxine"]
  },

  // --- Vitamins & Iron ---
  {
    canonicalName: "Vitamin D (25-OH)",
    shortName: "Vitamin D",
    category: "Vitamins",
    defaultUnit: "ng/mL",
    aliases: ["vitamin d", "25-hydroxy vitamin d", "25-oh vitamin d", "vit d", "vitamin d3", "25-oh vit d", "total vitamin d"]
  },
  {
    canonicalName: "Vitamin B12",
    shortName: "Vitamin B12",
    category: "Vitamins",
    defaultUnit: "pg/mL",
    aliases: ["vitamin b12", "b12", "cyanocobalamin", "serum vitamin b12", "vit b12", "cobalamin"]
  },
  {
    canonicalName: "Serum Iron",
    shortName: "Iron",
    category: "Iron Profile",
    defaultUnit: "ug/dL",
    aliases: ["serum iron", "iron", "s. iron"]
  },
  {
    canonicalName: "Ferritin",
    shortName: "Ferritin",
    category: "Iron Profile",
    defaultUnit: "ng/mL",
    aliases: ["ferritin", "serum ferritin", "s. ferritin"]
  },
  {
    canonicalName: "Total Iron Binding Capacity",
    shortName: "TIBC",
    category: "Iron Profile",
    defaultUnit: "ug/dL",
    aliases: ["tibc", "total iron binding capacity"]
  },

  // --- Electrolytes & Inflammatory ---
  {
    canonicalName: "Serum Sodium",
    shortName: "Sodium (Na+)",
    category: "Electrolytes",
    defaultUnit: "mmol/L",
    aliases: ["sodium", "serum sodium", "s. sodium", "na+", "na"]
  },
  {
    canonicalName: "Serum Potassium",
    shortName: "Potassium (K+)",
    category: "Electrolytes",
    defaultUnit: "mmol/L",
    aliases: ["potassium", "serum potassium", "s. potassium", "k+", "k"]
  },
  {
    canonicalName: "Serum Chloride",
    shortName: "Chloride (Cl-)",
    category: "Electrolytes",
    defaultUnit: "mmol/L",
    aliases: ["chloride", "serum chloride", "s. chloride", "cl-", "cl"]
  },
  {
    canonicalName: "Serum Calcium",
    shortName: "Calcium",
    category: "Electrolytes",
    defaultUnit: "mg/dL",
    aliases: ["calcium", "serum calcium", "s. calcium", "total calcium"]
  },
  {
    canonicalName: "C-Reactive Protein",
    shortName: "CRP",
    category: "Inflammatory",
    defaultUnit: "mg/L",
    aliases: ["crp", "c-reactive protein", "c reactive protein", "hs-crp", "high sensitivity crp"]
  }
];

/**
 * Match a raw test string against canonical dictionary
 */
export function findCanonicalBiomarker(rawTestName) {
  if (!rawTestName) return null;
  const cleaned = rawTestName
    .toLowerCase()
    .replace(/[^a-z0-9\s\/\-\+\.]/g, '')
    .trim();

  // 1. Exact alias match
  for (const entry of BIOMARKER_DICTIONARY) {
    for (const alias of entry.aliases) {
      if (cleaned === alias || cleaned.startsWith(alias + ' ') || cleaned.endsWith(' ' + alias)) {
        return entry;
      }
    }
  }

  // 2. Substring search for major canonical names
  for (const entry of BIOMARKER_DICTIONARY) {
    for (const alias of entry.aliases) {
      if (alias.length > 2 && cleaned.includes(alias)) {
        return entry;
      }
    }
  }

  return null;
}
