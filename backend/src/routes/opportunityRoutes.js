import express from 'express';
import {
    getOpportunities,
    createOpportunity,
    getOpportunityById,
    updateOpportunity,
    deleteOpportunity
} from '../controllers/opportunityController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
    .get(protect, getOpportunities)
    .post(protect, createOpportunity);

router.route('/:id')
    .get(protect, getOpportunityById)
    .put(protect, updateOpportunity)
    .delete(protect, deleteOpportunity);

export default router;
