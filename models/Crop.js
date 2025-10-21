import mongoose from 'mongoose';

const cropSchema = new mongoose.Schema({
  id: { type: Number, unique: true }, // Custom short ID
  name: String,
  suggestions: String,
  pesticides: String,
  fertilizers: String,
  suitableWeather: String,
  acres: Number,
  likes: { type: Number, default: 0 },
  comments: [{ text: String, createdAt: { type: Date, default: Date.now } }]
});

const Crop = mongoose.model('Crop', cropSchema);
export default Crop;
