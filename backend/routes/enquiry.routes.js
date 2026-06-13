import express from 'express';
import { createEnquiry, getEnquiries } from '../controllers/enquiry.controller.js';

const router = express.Router();

router.post('/', createEnquiry);
router.get('/', getEnquiries);

export default router;
