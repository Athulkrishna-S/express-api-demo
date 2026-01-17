import express from 'express';
const router = express.Router();
import { getHealth } from '../controllers/healthController.js';

router.get('/', getHealth);

export default router;

