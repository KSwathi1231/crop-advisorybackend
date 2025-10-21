import mongoose from 'mongoose';
import Crop from '../models/Crop.js';
import dotenv from 'dotenv';
dotenv.config({ path: '../.env' }); // ✅ this is the fix


const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
  console.error('❌ MONGO_URI is missing from environment');
  process.exit(1);
}

await mongoose.connect(MONGO_URI);

const crops = [
  {
    id: 1,
    name: 'Wheat',
    suggestions: 'Use drip irrigation and apply compost before sowing.',
    pesticides: 'BioShield or Neem extract recommended.',
    fertilizers: 'Apply NPK 20-20-20 during early growth.',
    suitableWeather: 'Cool and dry',
    acres: 5,
    likes: 0,
    comments: []
  },
  {
    id: 2,
    name: 'Rice',
    suggestions: 'Maintain standing water and transplant seedlings.',
    pesticides: 'Use Buprofezin or Chlorpyrifos.',
    fertilizers: 'Apply urea and potash after transplanting.',
    suitableWeather: 'Humid and rainy',
    acres: 8,
    likes: 0,
    comments: []
  },
  {
    id: 3,
    name: 'Maize',
    suggestions: 'Ensure proper spacing and weed control.',
    pesticides: 'Use Carbaryl or Lambda-cyhalothrin.',
    fertilizers: 'Apply DAP and urea in split doses.',
    suitableWeather: 'Warm and sunny',
    acres: 6,
    likes: 0,
    comments: []
  },
  {
    id: 4,
    name: 'Cotton',
    suggestions: 'Use mulch and monitor for bollworms.',
    pesticides: 'Spray Spinosad or Emamectin benzoate.',
    fertilizers: 'Apply nitrogen and potassium regularly.',
    suitableWeather: 'Hot and dry',
    acres: 7,
    likes: 0,
    comments: []
  },
  {
    id: 5,
    name: 'Sugarcane',
    suggestions: 'Use sett treatment and maintain moisture.',
    pesticides: 'Use Chlorpyrifos or Quinalphos.',
    fertilizers: 'Apply FYM and nitrogen-rich fertilizers.',
    suitableWeather: 'Warm and humid',
    acres: 10,
    likes: 0,
    comments: []
  },
  {
    id: 6,
    name: 'Barley',
    suggestions: 'Sow in rows and avoid waterlogging.',
    pesticides: 'Use Mancozeb or Propiconazole.',
    fertilizers: 'Apply phosphorus and potash before sowing.',
    suitableWeather: 'Cool and dry',
    acres: 4,
    likes: 0,
    comments: []
  },
  {
    id: 7,
    name: 'Soybean',
    suggestions: 'Use certified seeds and rotate crops.',
    pesticides: 'Use Imidacloprid or Thiamethoxam.',
    fertilizers: 'Apply phosphorus and potassium at sowing.',
    suitableWeather: 'Moderate rainfall',
    acres: 6,
    likes: 0,
    comments: []
  },
  {
    id: 8,
    name: 'Groundnut',
    suggestions: 'Ensure sandy soil and avoid excess water.',
    pesticides: 'Use Dimethoate or Monocrotophos.',
    fertilizers: 'Apply gypsum and potash during flowering.',
    suitableWeather: 'Warm and dry',
    acres: 5,
    likes: 0,
    comments: []
  },
  {
    id: 9,
    name: 'Millet',
    suggestions: 'Use drought-resistant varieties.',
    pesticides: 'Use organic sprays or neem oil.',
    fertilizers: 'Apply compost and micronutrients.',
    suitableWeather: 'Dry and arid',
    acres: 3,
    likes: 0,
    comments: []
  },
  {
    id: 10,
    name: 'Sorghum',
    suggestions: 'Sow in ridges and control weeds early.',
    pesticides: 'Use Malathion or Endosulfan.',
    fertilizers: 'Apply nitrogen and zinc sulfate.',
    suitableWeather: 'Hot and semi-arid',
    acres: 9,
    likes: 0,
    comments: []
  }
];

const seedCrops = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    await Crop.deleteMany({});
    await Crop.insertMany(crops);
    console.log('✅ Seeded 10 crops successfully');
    process.exit();
  } catch (err) {
    console.error('❌ Seeding failed:', err);
    process.exit(1);
  }
};



seedCrops();
