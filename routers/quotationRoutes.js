import express from 'express';
import { createQuotation, deleteQuotation, getAllQuotations, updateQuotation } from '../controllers/quotationController.js';
import { authenticate, authorizeAdmin } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.get('/', authenticate, getAllQuotations);
router.post('/', authenticate, createQuotation);
router.patch('/:id', authenticate, updateQuotation);
router.delete('/:id', authenticate, authorizeAdmin, deleteQuotation);

export default router;
