/**
 * Clinical Dictionary with Canonical Normalization & Physiological Plausibility Limits
 * 
 * Every parameter has strict physiological min/max bounds.
 * Values outside physiological bounds (e.g., Hemoglobin = 339) are automatically rejected.
 */
export const CLINICAL_DICTIONARY = [
  // --- Complete Blood Count (CBC) ---
  {
    canonicalName: "Hemoglobin",
    shortName: "Hb",
    category: "Hematology",
    defaultUnit: "g/dL",
    aliases: [
      "hemoglobin", "haemoglobin", "hb", "hgb", "s. hemoglobin", "blood hb", 
      "haemoglobin (hb)", "hemoglobin (hb)", "total hemoglobin"
    ],
    // Human absolute physiological limits: 1.0 to 26.0 g/dL
    physMin: 1.0,
    physMax: 26.0,
    unitAliases: ["g/dl", "gm/dl", "gms%", "gm%", "g%", "gm/100ml"]
  },
  {
    canonicalName: "Total RBC Count",
    shortName: "RBC",
    category: "Hematology",
    defaultUnit: "million/mcL",
    aliases: [
      "rbc", "rbc count", "total rbc", "red blood cell count", "red blood cells", 
      "total erythrocyte count", "erythrocyte count", "total rbc count"
    ],
    physMin: 0.5,
    physMax: 10.0,
    unitAliases: ["million/mcl", "mil/cumm", "10^6/ul", "million/cumm", "10^6/mcl"]
  },
  {
    canonicalName: "Total Leukocyte Count (WBC)",
    shortName: "WBC / TLC",
    category: "Hematology",
    defaultUnit: "/mcL",
    aliases: [
      "wbc", "wbc count", "total wbc", "white blood cell count", "total leukocyte count", 
      "tlc", "total leucocyte count", "leukocytes", "white blood cells"
    ],
    physMin: 200,
    physMax: 150000,
    unitAliases: ["/mcl", "/cumm", "cells/cumm", "cumm", "/cmm", "10^3/ul", "cells/mcl"]
  },
  {
    canonicalName: "Platelet Count",
    shortName: "Platelets",
    category: "Hematology",
    defaultUnit: "lakhs/mcL",
    aliases: [
      "platelet count", "platelets", "plt", "total platelets", "thrombocyte count", 
      "platelet", "total platelet count"
    ],
    // Supports both absolute count (10,000 - 2,000,000) and lakhs notation (0.1 - 20.0)
    physMin: 0.05,
    physMax: 2500000,
    unitAliases: ["lakhs/mcl", "lakhs/cumm", "/cumm", "/mcl", "10^3/ul", "thou/cumm"]
  },
  {
    canonicalName: "Packed Cell Volume (PCV)",
    shortName: "PCV / Hematocrit",
    category: "Hematology",
    defaultUnit: "%",
    aliases: ["pcv", "packed cell volume", "hematocrit", "hct", "packed cell volume (pcv)"],
    physMin: 5.0,
    physMax: 75.0,
    unitAliases: ["%", "percent"]
  },
  {
    canonicalName: "Mean Corpuscular Volume",
    shortName: "MCV",
    category: "Hematology",
    defaultUnit: "fL",
    aliases: ["mcv", "mean corpuscular volume"],
    physMin: 40.0,
    physMax: 150.0,
    unitAliases: ["fl", "femtoliter", "cu microns"]
  },
  {
    canonicalName: "Mean Corpuscular Hemoglobin",
    shortName: "MCH",
    category: "Hematology",
    defaultUnit: "pg",
    aliases: ["mch", "mean corpuscular hemoglobin", "mean corpuscular haemoglobin"],
    physMin: 10.0,
    physMax: 50.0,
    unitAliases: ["pg", "picogram"]
  },
  {
    canonicalName: "MCHC",
    shortName: "MCHC",
    category: "Hematology",
    defaultUnit: "g/dL",
    aliases: ["mchc", "mean corpuscular hemoglobin concentration", "mean corpuscular haemoglobin concentration"],
    physMin: 15.0,
    physMax: 45.0,
    unitAliases: ["g/dl", "gm/dl", "%", "g/l"]
  },
  {
    canonicalName: "Neutrophils",
    shortName: "Neutrophils",
    category: "Differential Count",
    defaultUnit: "%",
    aliases: ["neutrophils", "neutrophil", "segs", "segmented neutrophils", "polymorphs"],
    physMin: 0.0,
    physMax: 100.0,
    unitAliases: ["%"]
  },
  {
    canonicalName: "Lymphocytes",
    shortName: "Lymphocytes",
    category: "Differential Count",
    defaultUnit: "%",
    aliases: ["lymphocytes", "lymphocyte", "lymphs"],
    physMin: 0.0,
    physMax: 100.0,
    unitAliases: ["%"]
  },
  {
    canonicalName: "Eosinophils",
    shortName: "Eosinophils",
    category: "Differential Count",
    defaultUnit: "%",
    aliases: ["eosinophils", "eosinophil", "eos"],
    physMin: 0.0,
    physMax: 100.0,
    unitAliases: ["%"]
  },
  {
    canonicalName: "Monocytes",
    shortName: "Monocytes",
    category: "Differential Count",
    defaultUnit: "%",
    aliases: ["monocytes", "monocyte", "monos"],
    physMin: 0.0,
    physMax: 100.0,
    unitAliases: ["%"]
  },
  {
    canonicalName: "Basophils",
    shortName: "Basophils",
    category: "Differential Count",
    defaultUnit: "%",
    aliases: ["basophils", "basophil"],
    physMin: 0.0,
    physMax: 20.0,
    unitAliases: ["%"]
  },
  {
    canonicalName: "ESR",
    shortName: "ESR",
    category: "Hematology",
    defaultUnit: "mm/hr",
    aliases: ["esr", "erythrocyte sedimentation rate", "esr (westergren)", "esr 1st hour"],
    physMin: 0.0,
    physMax: 160.0,
    unitAliases: ["mm/hr", "mm/1st hr", "mm/1hr", "mm"]
  },

  // --- Blood Sugar & Diabetes ---
  {
    canonicalName: "Fasting Blood Glucose",
    shortName: "FBS",
    category: "Diabetes",
    defaultUnit: "mg/dL",
    aliases: [
      "fasting blood glucose", "fasting blood sugar", "fbs", "glucose fasting", 
      "glucose, fasting", "fasting glucose", "blood sugar fasting", "glucose (f)"
    ],
    physMin: 20.0,
    physMax: 1000.0,
    unitAliases: ["mg/dl", "mg%", "mmol/l"]
  },
  {
    canonicalName: "Postprandial Blood Glucose",
    shortName: "PPBS",
    category: "Diabetes",
    defaultUnit: "mg/dL",
    aliases: [
      "postprandial blood glucose", "postprandial blood sugar", "ppbs", "glucose pp", 
      "glucose post prandial", "blood sugar pp", "post prandial glucose", "glucose (pp)"
    ],
    physMin: 20.0,
    physMax: 1000.0,
    unitAliases: ["mg/dl", "mg%", "mmol/l"]
  },
  {
    canonicalName: "HbA1c",
    shortName: "HbA1c",
    category: "Diabetes",
    defaultUnit: "%",
    aliases: ["hba1c", "glycated hemoglobin", "glycosylated hemoglobin", "hemoglobin a1c", "glycated hb", "hba1c (glycated hemoglobin)"],
    physMin: 3.0,
    physMax: 22.0,
    unitAliases: ["%", "percent", "mmol/mol"]
  },

  // --- Kidney Function ---
  {
    canonicalName: "Serum Creatinine",
    shortName: "Creatinine",
    category: "Kidney Function",
    defaultUnit: "mg/dL",
    aliases: ["serum creatinine", "creatinine", "s. creatinine", "creatinine serum", "creatinine - serum"],
    physMin: 0.1,
    physMax: 30.0,
    unitAliases: ["mg/dl", "mg%", "umol/l"]
  },
  {
    canonicalName: "Blood Urea Nitrogen",
    shortName: "BUN",
    category: "Kidney Function",
    defaultUnit: "mg/dL",
    aliases: ["blood urea nitrogen", "bun", "urea", "blood urea", "serum urea", "urea - serum"],
    physMin: 2.0,
    physMax: 350.0,
    unitAliases: ["mg/dl", "mg%", "mmol/l"]
  },
  {
    canonicalName: "Uric Acid",
    shortName: "Uric Acid",
    category: "Kidney Function",
    defaultUnit: "mg/dL",
    aliases: ["uric acid", "serum uric acid", "s. uric acid", "uric acid - serum"],
    physMin: 0.5,
    physMax: 30.0,
    unitAliases: ["mg/dl", "mg%", "umol/l"]
  },

  // --- Lipid Profile ---
  {
    canonicalName: "Total Cholesterol",
    shortName: "Cholesterol",
    category: "Lipid Profile",
    defaultUnit: "mg/dL",
    aliases: ["total cholesterol", "serum cholesterol", "cholesterol total", "s. cholesterol", "cholesterol"],
    physMin: 30.0,
    physMax: 900.0,
    unitAliases: ["mg/dl", "mg%", "mmol/l"]
  },
  {
    canonicalName: "HDL Cholesterol",
    shortName: "HDL",
    category: "Lipid Profile",
    defaultUnit: "mg/dL",
    aliases: ["hdl cholesterol", "hdl-c", "hdl", "high density lipoprotein", "serum hdl", "hdl - cholesterol"],
    physMin: 5.0,
    physMax: 200.0,
    unitAliases: ["mg/dl", "mg%", "mmol/l"]
  },
  {
    canonicalName: "LDL Cholesterol",
    shortName: "LDL",
    category: "Lipid Profile",
    defaultUnit: "mg/dL",
    aliases: ["ldl cholesterol", "ldl-c", "ldl", "low density lipoprotein", "calculated ldl", "direct ldl", "ldl - cholesterol"],
    physMin: 10.0,
    physMax: 600.0,
    unitAliases: ["mg/dl", "mg%", "mmol/l"]
  },
  {
    canonicalName: "Triglycerides",
    shortName: "TG",
    category: "Lipid Profile",
    defaultUnit: "mg/dL",
    aliases: ["triglycerides", "serum triglycerides", "tg", "triglyceride", "s. triglycerides", "serum triglyceride"],
    physMin: 10.0,
    physMax: 3500.0,
    unitAliases: ["mg/dl", "mg%", "mmol/l"]
  },
  {
    canonicalName: "VLDL Cholesterol",
    shortName: "VLDL",
    category: "Lipid Profile",
    defaultUnit: "mg/dL",
    aliases: ["vldl cholesterol", "vldl-c", "vldl", "very low density lipoprotein", "vldl - cholesterol"],
    physMin: 1.0,
    physMax: 250.0,
    unitAliases: ["mg/dl", "mg%", "mmol/l"]
  },

  // --- Liver Function ---
  {
    canonicalName: "Total Bilirubin",
    shortName: "Bilirubin Total",
    category: "Liver Function",
    defaultUnit: "mg/dL",
    aliases: ["total bilirubin", "bilirubin total", "serum bilirubin total", "s. bilirubin total", "bilirubin (total)", "s. bilirubin (t)"],
    physMin: 0.05,
    physMax: 50.0,
    unitAliases: ["mg/dl", "mg%", "umol/l"]
  },
  {
    canonicalName: "Direct Bilirubin",
    shortName: "Bilirubin Direct",
    category: "Liver Function",
    defaultUnit: "mg/dL",
    aliases: ["direct bilirubin", "bilirubin direct", "conjugated bilirubin", "s. bilirubin direct", "s. bilirubin (d)"],
    physMin: 0.0,
    physMax: 35.0,
    unitAliases: ["mg/dl", "mg%", "umol/l"]
  },
  {
    canonicalName: "SGOT (AST)",
    shortName: "SGOT / AST",
    category: "Liver Function",
    defaultUnit: "U/L",
    aliases: ["sgot", "ast", "aspartate aminotransferase", "sgot/ast", "aspartate transaminase", "sgot (ast)", "s.g.o.t."],
    physMin: 1.0,
    physMax: 6000.0,
    unitAliases: ["u/l", "iu/l", "units/l"]
  },
  {
    canonicalName: "SGPT (ALT)",
    shortName: "SGPT / ALT",
    category: "Liver Function",
    defaultUnit: "U/L",
    aliases: ["sgpt", "alt", "alanine aminotransferase", "sgpt/alt", "alanine transaminase", "sgpt (alt)", "s.g.p.t."],
    physMin: 1.0,
    physMax: 6000.0,
    unitAliases: ["u/l", "iu/l", "units/l"]
  },
  {
    canonicalName: "Alkaline Phosphatase",
    shortName: "ALP",
    category: "Liver Function",
    defaultUnit: "U/L",
    aliases: ["alkaline phosphatase", "alp", "serum alkaline phosphatase", "alk phos", "alkaline phosphatase (alp)"],
    physMin: 10.0,
    physMax: 3500.0,
    unitAliases: ["u/l", "iu/l", "units/l"]
  },
  {
    canonicalName: "Total Protein",
    shortName: "Total Protein",
    category: "Liver Function",
    defaultUnit: "g/dL",
    aliases: ["total protein", "serum total protein", "protein total", "s. protein"],
    physMin: 2.0,
    physMax: 15.0,
    unitAliases: ["g/dl", "gm/dl", "g/l"]
  },
  {
    canonicalName: "Serum Albumin",
    shortName: "Albumin",
    category: "Liver Function",
    defaultUnit: "g/dL",
    aliases: ["serum albumin", "albumin", "s. albumin"],
    physMin: 1.0,
    physMax: 8.0,
    unitAliases: ["g/dl", "gm/dl", "g/l"]
  },

  // --- Thyroid Function ---
  {
    canonicalName: "TSH",
    shortName: "TSH",
    category: "Thyroid",
    defaultUnit: "uIU/mL",
    aliases: [
      "tsh", "thyroid stimulating hormone", "tsh 3rd generation", "s. tsh", 
      "ultrasensitive tsh", "tsh, ultrasensitive", "tsh (thyroid stimulating hormone)"
    ],
    physMin: 0.001,
    physMax: 250.0,
    unitAliases: ["uiu/ml", "uu/ml", "uui/ml", "miu/l", "uiv/ml", "mcui/ml"]
  },
  {
    canonicalName: "Total T3",
    shortName: "T3",
    category: "Thyroid",
    defaultUnit: "ng/dL",
    aliases: ["total t3", "t3", "triiodothyronine", "serum t3", "total triiodothyronine"],
    physMin: 10.0,
    physMax: 800.0,
    unitAliases: ["ng/dl", "ng/ml", "nmol/l"]
  },
  {
    canonicalName: "Total T4",
    shortName: "T4",
    category: "Thyroid",
    defaultUnit: "ug/dL",
    aliases: ["total t4", "t4", "thyroxine", "serum t4", "total thyroxine"],
    physMin: 0.2,
    physMax: 35.0,
    unitAliases: ["ug/dl", "mcg/dl", "nmol/l"]
  },
  {
    canonicalName: "Free T3",
    shortName: "FT3",
    category: "Thyroid",
    defaultUnit: "pg/mL",
    aliases: ["free t3", "ft3", "free triiodothyronine"],
    physMin: 0.2,
    physMax: 30.0,
    unitAliases: ["pg/ml", "pmol/l"]
  },
  {
    canonicalName: "Free T4",
    shortName: "FT4",
    category: "Thyroid",
    defaultUnit: "ng/dL",
    aliases: ["free t4", "ft4", "free thyroxine"],
    physMin: 0.05,
    physMax: 15.0,
    unitAliases: ["ng/dl", "pmol/l"]
  },

  // --- Vitamins & Minerals ---
  {
    canonicalName: "Vitamin D (25-OH)",
    shortName: "Vitamin D",
    category: "Vitamins",
    defaultUnit: "ng/mL",
    aliases: [
      "vitamin d", "25-hydroxy vitamin d", "25-oh vitamin d", "vit d", "vitamin d3", 
      "25-oh vit d", "total vitamin d", "25 - hydroxy vitamin d"
    ],
    physMin: 2.0,
    physMax: 300.0,
    unitAliases: ["ng/ml", "nmol/l"]
  },
  {
    canonicalName: "Vitamin B12",
    shortName: "Vitamin B12",
    category: "Vitamins",
    defaultUnit: "pg/mL",
    aliases: ["vitamin b12", "b12", "cyanocobalamin", "serum vitamin b12", "vit b12", "cobalamin"],
    physMin: 20.0,
    physMax: 3000.0,
    unitAliases: ["pg/ml", "pmol/l"]
  },

  // --- Electrolytes ---
  {
    canonicalName: "Serum Sodium",
    shortName: "Sodium (Na+)",
    category: "Electrolytes",
    defaultUnit: "mmol/L",
    aliases: ["sodium", "serum sodium", "s. sodium", "na+", "na", "sodium (na+)"],
    physMin: 90.0,
    physMax: 190.0,
    unitAliases: ["mmol/l", "meq/l"]
  },
  {
    canonicalName: "Serum Potassium",
    shortName: "Potassium (K+)",
    category: "Electrolytes",
    defaultUnit: "mmol/L",
    aliases: ["potassium", "serum potassium", "s. potassium", "k+", "k", "potassium (k+)"],
    physMin: 1.0,
    physMax: 12.0,
    unitAliases: ["mmol/l", "meq/l"]
  },
  {
    canonicalName: "Serum Chloride",
    shortName: "Chloride (Cl-)",
    category: "Electrolytes",
    defaultUnit: "mmol/L",
    aliases: ["chloride", "serum chloride", "s. chloride", "cl-", "cl"],
    physMin: 50.0,
    physMax: 160.0,
    unitAliases: ["mmol/l", "meq/l"]
  },
  {
    canonicalName: "Serum Calcium",
    shortName: "Calcium",
    category: "Electrolytes",
    defaultUnit: "mg/dL",
    aliases: ["calcium", "serum calcium", "s. calcium", "total calcium"],
    physMin: 3.0,
    physMax: 20.0,
    unitAliases: ["mg/dl", "mmol/l"]
  }
];

/**
 * Lookup matching dictionary entry by parameter name
 */
export function matchClinicalDictionary(rawName) {
  if (!rawName) return null;
  const cleaned = rawName
    .toLowerCase()
    .replace(/[:\-_,]/g, ' ')
    .replace(/[^a-z0-9\s\/\+\(\)]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  // 1. Exact alias match
  for (const entry of CLINICAL_DICTIONARY) {
    for (const alias of entry.aliases) {
      if (cleaned === alias) {
        return entry;
      }
    }
  }

  // 2. Exact word boundaries match
  for (const entry of CLINICAL_DICTIONARY) {
    for (const alias of entry.aliases) {
      if (alias.length >= 2) {
        const regex = new RegExp(`^${alias}$|^${alias}\\s|\\s${alias}$`, 'i');
        if (regex.test(cleaned)) {
          return entry;
        }
      }
    }
  }

  return null;
}
