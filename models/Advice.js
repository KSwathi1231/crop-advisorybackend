import mongoose from 'mongoose';

const adviceSchema = new mongoose.Schema({
  cropName: { type: String, required: true },
  farmerPhone: { type: String },
  acres: { type: Number },
  minAcres: { type: Number },
  maxAcres: { type: Number },
  advice: { type: String },
  likes: { type: Number, default: 0 },
  comments: [
    {
      text: String,
      date: { type: Date, default: Date.now }
    }
  ]
}, { timestamps: true });

const Advice = mongoose.model('Advice', adviceSchema);

export default Advice;
