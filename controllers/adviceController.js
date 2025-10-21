import Advice from '../models/Advice.js';

// 🔹 List all advice
export const listAdvices = async (req, res) => {
  try {
    const advices = await Advice.find().sort({ createdAt: -1 });
    res.json(advices);
  } catch (err) {
    console.error('[Advice] listAdvices error:', err);
    res.status(500).json({ error: 'Failed to fetch advice' });
  }
};

// 🔹 Filter advice by acres
export const getAdviceByAcres = async (req, res) => {
  const acres = parseInt(req.query.acres, 10);
  if (isNaN(acres)) {
    return res.status(400).json({ error: 'Invalid acres value' });
  }

  try {
    const advices = await Advice.find({
      minAcres: { $lte: acres },
      maxAcres: { $gte: acres }
    }).sort({ createdAt: -1 });
    res.json(advices);
  } catch (err) {
    console.error('[Advice] getAdviceByAcres error:', err);
    res.status(500).json({ error: 'Failed to filter advice by acres' });
  }
};

// 🔹 Search advice by crop name
export const searchAdviceByCrop = async (req, res) => {
  const crop = req.query.crop || '';
  try {
    const advices = await Advice.find({
      cropName: { $regex: crop, $options: 'i' }
    }).sort({ createdAt: -1 });
    res.json(advices);
  } catch (err) {
    console.error('[Advice] searchAdviceByCrop error:', err);
    res.status(500).json({ error: 'Failed to search advice' });
  }
};

// 🔹 Create advice (farmer submits)
export const createAdvice = async (req, res) => {
  const { cropName, farmerPhone, acres } = req.body;

  if (!cropName || !farmerPhone || !acres || isNaN(acres)) {
    return res.status(400).json({ error: 'Missing or invalid input fields' });
  }

  try {
    const newAdvice = new Advice({
      cropName,
      farmerPhone,
      acres,
      minAcres: acres - 2,
      maxAcres: acres + 2,
      advice: `Default advice for ${cropName} (${acres} acres)`
    });
    await newAdvice.save();
    res.status(201).json(newAdvice);
  } catch (err) {
    console.error('[Advice] createAdvice error:', err);
    res.status(500).json({ error: 'Failed to create advice' });
  }
};

// 🔹 Like an advice
export const likeAdvice = async (req, res) => {
  const { id } = req.params;
  try {
    const advice = await Advice.findById(id);
    if (!advice) return res.status(404).json({ error: 'Advice not found' });

    advice.likes = (advice.likes || 0) + 1;
    await advice.save();
    res.json({ likes: advice.likes });
  } catch (err) {
    console.error('[Advice] likeAdvice error:', err);
    res.status(500).json({ error: 'Failed to like advice' });
  }
};

// 🔹 Comment on an advice
export const commentOnAdvice = async (req, res) => {
  const { id } = req.params;
  const { comment } = req.body;

  if (!comment || comment.trim().length < 2) {
    return res.status(400).json({ error: 'Comment must be at least 2 characters' });
  }

  try {
    const advice = await Advice.findById(id);
    if (!advice) return res.status(404).json({ error: 'Advice not found' });

    advice.comments = advice.comments || [];
    advice.comments.push({ text: comment.trim(), date: new Date() });
    await advice.save();
    res.json({ comments: advice.comments });
  } catch (err) {
    console.error('[Advice] commentOnAdvice error:', err);
    res.status(500).json({ error: 'Failed to comment on advice' });
  }
};
