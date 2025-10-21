// server/controllers/cropController.js
import Crop from '../models/Crop.js';

export const getCrops = async (req, res) => {
  try {
    const crops = await Crop.find();
    res.json(crops);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch crops', error: err.message });
  }
};

export const createCrop = async (req, res) => {
  try {
    // normalize pesticides/fertilizers to arrays (accept comma-separated strings or arrays)
    const normalize = (val) => {
      if (Array.isArray(val)) return val;
      if (typeof val === 'string') return val.split(',').map(s => s.trim()).filter(Boolean);
      return [];
    };
    const body = { ...req.body };
    if (body.pesticides !== undefined) body.pesticides = normalize(body.pesticides);
    if (body.fertilizers !== undefined) body.fertilizers = normalize(body.fertilizers);

    const crop = new Crop(body);
    await crop.save();
    // emit event for realtime clients
    try { const io = req.app.get('io'); io && io.emit('crop:created', crop); } catch(e){}
    res.status(201).json(crop);
  } catch (err) {
    res.status(500).json({ message: 'Failed to create crop', error: err.message });
  }
};

export const updateCrop = async (req, res) => {
  try {
    const normalize = (val) => {
      if (Array.isArray(val)) return val;
      if (typeof val === 'string') return val.split(',').map(s => s.trim()).filter(Boolean);
      return [];
    };
    const body = { ...req.body };
    if (body.pesticides !== undefined) body.pesticides = normalize(body.pesticides);
    if (body.fertilizers !== undefined) body.fertilizers = normalize(body.fertilizers);

    const crop = await Crop.findByIdAndUpdate(req.params.id, body, { new: true });
    try { const io = req.app.get('io'); io && io.emit('crop:updated', crop); } catch(e){}
    res.json(crop);
  } catch (err) {
    res.status(500).json({ message: 'Failed to update crop', error: err.message });
  }
};

export const deleteCrop = async (req, res) => {
  try {
    const removed = await Crop.findByIdAndDelete(req.params.id);
    try { const io = req.app.get('io'); io && io.emit('crop:deleted', { id: req.params.id }); } catch(e){}
    res.json({ message: 'Crop deleted', removed });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete crop', error: err.message });
  }
};

export const likeCrop = async (req, res) => {
  try {
    const crop = await Crop.findById(req.params.id);
    crop.likes += 1;
    await crop.save();
    try { const io = req.app.get('io'); io && io.emit('crop:liked', { id: crop._id, likes: crop.likes }); } catch(e){}
    res.json({ success: true, likes: crop.likes });
  } catch (err) {
    res.status(500).json({ message: 'Failed to like crop', error: err.message });
  }
};

export const commentCrop = async (req, res) => {
  try {
    const crop = await Crop.findById(req.params.id);
    crop.comments.push({ text: req.body.text });
    await crop.save();
    try { const io = req.app.get('io'); io && io.emit('crop:commented', { id: crop._id, comments: crop.comments }); } catch(e){}
    res.json({ success: true, comments: crop.comments });
  } catch (err) {
    res.status(500).json({ message: 'Failed to comment on crop', error: err.message });
  }
};
