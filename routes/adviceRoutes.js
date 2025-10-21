import express from 'express';
import multer from 'multer';
import {
  listAdvices,
  createAdvice,
  likeAdvice,
  commentOnAdvice,
  getAdviceByAcres,
  searchAdviceByCrop
} from '../controllers/adviceController.js';
import { verifyToken } from '../middleware/authMiddleware.js';

const upload = multer({ dest: 'uploads/temp/' });
const router = express.Router();

// 🔹 List all advices
router.get('/', listAdvices);

// 🔹 Filter advice by acres (used after farmer login)
router.get('/by-acres', getAdviceByAcres);

// 🔹 Search advice by crop name (used in advice history search bar)
router.get('/search', searchAdviceByCrop);

// 🔹 Create advice (farmer submits)
router.post('/', upload.single('cropImage'), createAdvice);

// 🔹 Like an advice
router.post('/:id/like', verifyToken, likeAdvice);

// 🔹 Comment on an advice
router.post('/:id/comment', verifyToken, commentOnAdvice);

export default router;
