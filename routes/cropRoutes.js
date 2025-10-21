import express from 'express';
import Crop from '../models/Crop.js';

const router = express.Router();

// ✅ Create Crop
router.post('/', async (req, res) => {
  try {
    const cropData = req.body;
    const newCrop = new Crop(cropData);
    await newCrop.save();
    res.status(201).json(newCrop);
  } catch (err) {
    console.error('Insert error:', err);
    res.status(500).json({ error: 'Failed to insert crop', details: err.message });
  }
});

// ✅ Get Crops (Search by name only)
router.get('/', async (req, res) => {
  try {
    const { name } = req.query;
    const query = {};

    if (name) {
      query.name = { $regex: name, $options: 'i' }; // case-insensitive search
    }

    const crops = await Crop.find(query);
    console.log('📦 Crops returned:', crops.length);
    res.json(crops);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch crops' });
  }
});

// ✅ Update Crop
router.put('/:id', async (req, res) => {
  try {
    const crop = await Crop.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(crop);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update crop' });
  }
});

// ✅ Delete Crop
router.delete('/:id', async (req, res) => {
  try {
    await Crop.findByIdAndDelete(req.params.id);
    res.json({ message: 'Crop deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete crop' });
  }
});

// ✅ Like Crop
router.post('/:id/like', async (req, res) => {
  try {
    const crop = await Crop.findById(req.params.id);
    crop.likes = (crop.likes || 0) + 1;
    await crop.save();
    res.json(crop);
  } catch (err) {
    res.status(500).json({ error: 'Failed to like crop' });
  }
});

// ✅ Comment on Crop
router.post('/:id/comment', async (req, res) => {
  try {
    const crop = await Crop.findById(req.params.id);
    crop.comments.push({ text: req.body.text });
    await crop.save();
    res.json(crop);
  } catch (err) {
    res.status(500).json({ error: 'Failed to comment on crop' });
  }
});

export default router;
