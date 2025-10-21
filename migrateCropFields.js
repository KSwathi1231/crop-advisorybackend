// server/migrateCropFields.js
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Crop from './models/Crop.js';

dotenv.config();

const normalize = (val) => {
  if (!val) return [];
  if (Array.isArray(val)) return val;
  if (typeof val === 'string') return val.split(',').map(s => s.trim()).filter(Boolean);
  return [];
};

const run = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    const crops = await Crop.find();
    for (const c of crops) {
      const update = {};
      if (typeof c.pesticides === 'string') update.pesticides = normalize(c.pesticides);
      if (typeof c.fertilizers === 'string') update.fertilizers = normalize(c.fertilizers);
      if (Object.keys(update).length) {
        await Crop.findByIdAndUpdate(c._id, update);
        console.log('Updated', c._id);
      }
    }
    console.log('Done');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

run();