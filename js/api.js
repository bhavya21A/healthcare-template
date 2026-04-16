(function () {
  const localMedicines = [
    { name: "Acetaminophen", generic: "Paracetamol", category: "Fever and pain relief", tags: ["common", "OTC", "pain"], context: "Used for temporary relief of fever or mild pain when appropriate.", warning: "Avoid exceeding label limits. Ask a clinician about liver disease, alcohol use, pregnancy, children, or combined products.", ingredient: "Acetaminophen" },
    { name: "Ibuprofen", generic: "Ibuprofen", category: "Fever and pain relief", tags: ["NSAID", "pain", "inflammation"], context: "Used in many OTC products for pain, fever, and inflammation support.", warning: "May not suit stomach ulcers, kidney disease, blood thinners, pregnancy, or some heart conditions.", ingredient: "Ibuprofen" },
    { name: "Cetirizine", generic: "Cetirizine hydrochloride", category: "Cold and allergy", tags: ["allergy", "antihistamine"], context: "Commonly used for allergy symptoms such as sneezing, runny nose, and itching.", warning: "Can cause drowsiness. Check with a clinician for children, pregnancy, or combined medicines.", ingredient: "Cetirizine" },
    { name: "Loratadine", generic: "Loratadine", category: "Cold and allergy", tags: ["allergy", "non-drowsy"], context: "An antihistamine used for seasonal allergy symptom relief in suitable patients.", warning: "Follow product labeling. Ask a clinician if symptoms persist or other medicines are being used.", ingredient: "Loratadine" },
    { name: "Omeprazole", generic: "Omeprazole", category: "Digestive support", tags: ["acid reflux", "PPI"], context: "Used in some OTC and prescription contexts for frequent heartburn or acid-related concerns.", warning: "Persistent digestive symptoms need medical review. Long-term use should be clinician-guided.", ingredient: "Omeprazole" },
    { name: "Oral Rehydration Salts", generic: "ORS", category: "Digestive support", tags: ["hydration", "first-aid"], context: "Supports fluid and electrolyte replacement in dehydration-risk scenarios.", warning: "Seek medical care for severe dehydration, blood in stool, high fever, infants, older adults, or worsening symptoms.", ingredient: "Electrolytes" },
    { name: "Vitamin D3", generic: "Cholecalciferol", category: "Vitamins and supplements", tags: ["supplement", "bone health"], context: "Supplement sometimes used when intake, sunlight exposure, or reviewed levels indicate need.", warning: "High doses can be harmful. Use clinician guidance for deficiency treatment or long-term supplementation.", ingredient: "Cholecalciferol" },
    { name: "Hydrocortisone Cream", generic: "Hydrocortisone topical", category: "Dermatology support", tags: ["skin", "itch", "topical"], context: "Topical product sometimes used for minor irritation or itching when label directions fit.", warning: "Avoid infected wounds, eyes, or large areas unless directed. Persistent rashes need evaluation.", ingredient: "Hydrocortisone" },
    { name: "Antiseptic Solution", generic: "First-aid antiseptic", category: "First-aid essentials", tags: ["first aid", "wound care"], context: "Used in first-aid settings for minor cuts according to product instructions.", warning: "Deep wounds, bites, burns, heavy bleeding, or infection signs require medical care.", ingredient: "Antiseptic" }
  ];

  async function fetchOpenFdaLabel(query) {
    const term = encodeURIComponent(query.trim());
    if (!term) return [];
    const url = `https://api.fda.gov/drug/label.json?search=openfda.generic_name:${term}+openfda.brand_name:${term}&limit=3`;
    const response = await fetch(url);
    if (!response.ok) throw new Error("openFDA request failed");
    const data = await response.json();
    return (data.results || []).map((item) => ({
      name: item.openfda?.brand_name?.[0] || item.openfda?.generic_name?.[0] || query,
      generic: item.openfda?.generic_name?.[0] || "Not listed",
      category: "openFDA label result",
      tags: ["openFDA", item.openfda?.product_type?.[0] || "label"],
      context: firstText(item.indications_and_usage) || firstText(item.purpose) || "Label information available from openFDA.",
      warning: firstText(item.warnings) || "Review the complete label and consult a clinician or pharmacist.",
      ingredient: item.active_ingredient?.[0] || item.openfda?.substance_name?.[0] || "See label"
    }));
  }

  async function fetchRxNavSuggestions(query) {
    const term = encodeURIComponent(query.trim());
    if (!term) return [];
    const response = await fetch(`https://rxnav.nlm.nih.gov/REST/approximateTerm.json?term=${term}&maxEntries=6`);
    if (!response.ok) throw new Error("RxNav request failed");
    const data = await response.json();
    return data.approximateGroup?.candidate?.map((item) => item.name).filter(Boolean) || [];
  }

  function firstText(value) { return Array.isArray(value) ? value[0] : value; }

  window.MedinovaApi = { localMedicines, fetchOpenFdaLabel, fetchRxNavSuggestions };
})();
