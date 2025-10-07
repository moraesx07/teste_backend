import express from 'express';
import { authenticateToken } from '../middleware/authMiddleware.js';
import { validate } from '../middleware/validateMiddleware.js';
import { getSensores, createSensor, updateSensor, deleteSensor } from '../controllers/sensoresController.js';
import { SensorSchema } from '../controllers/sensoresController.js';

const router = express.Router();

router.get('/sensores', authenticateToken, getSensores);
router.post('/sensores', authenticateToken, validate(SensorSchema), createSensor);
router.patch('/sensores/:id', authenticateToken, validate(SensorSchema), updateSensor);
router.delete('/sensores/:id', authenticateToken, deleteSensor);

export default router;