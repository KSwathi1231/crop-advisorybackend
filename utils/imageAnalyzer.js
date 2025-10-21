// utils/imageAnalyzer.js

export const analyzeImage = (cropName) => {
  const adviceMap = {
    wheat: "Ensure proper irrigation and use nitrogen-rich fertilizer. Watch for rust and powdery mildew.",
    rice: "Maintain water levels and monitor for leaf blight. Use potassium-based fertilizers.",
    maize: "Use phosphorus-rich fertilizer and check for stem borers. Ensure proper spacing.",
    cotton: "Apply potassium fertilizer and monitor for bollworms. Avoid waterlogging.",
    sugarcane: "Use organic compost and nitrogen fertilizers. Watch for shoot borers and red rot.",
    soybean: "Ensure well-drained soil and use phosphorus fertilizer. Monitor for aphids and rust.",
    groundnut: "Use gypsum and potash. Avoid excess moisture and watch for leaf spot disease.",
    tomato: "Use balanced NPK fertilizer. Monitor for early blight and fruit borers.",
    chili: "Apply neem-based pesticides. Use nitrogen and potassium fertilizers. Watch for thrips.",
    sunflower: "Use nitrogen and phosphorus fertilizers. Monitor for downy mildew and caterpillars.",
    banana: "Use compost and potassium-rich fertilizer. Watch for nematodes and leaf spot.",
    brinjal: "Use organic manure and monitor for shoot borers. Avoid overwatering.",
    onion: "Use phosphorus and potash. Watch for fungal infections and ensure good drainage.",
    potato: "Use nitrogen and potash. Monitor for late blight and maintain cool soil temperature."
  };

  return adviceMap[cropName.toLowerCase()] || "General advice: Maintain soil health, use balanced fertilizers, and monitor for common pests.";
};
