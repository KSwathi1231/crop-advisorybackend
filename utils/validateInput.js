// utils/validateInput.js

export const validateCropInput = (data) => {
  const { name, suggestions, pesticides, fertilizers, suitableWeather } = data;
  const hasPesticides = Array.isArray(pesticides) ? pesticides.length > 0 : Boolean(pesticides && String(pesticides).trim());
  const hasFertilizers = Array.isArray(fertilizers) ? fertilizers.length > 0 : Boolean(fertilizers && String(fertilizers).trim());
  if (!name || !suggestions || !hasPesticides || !hasFertilizers || !suitableWeather) {
    return "All crop fields are required.";
  }
  return null;
};

export const validateFarmerInput = (data) => {
  const { cropName, farmerPhone, acres } = data;
  if (!cropName || !farmerPhone || !acres) {
    return "Crop name, phone number, and acres are required.";
  }
  return null;
};
