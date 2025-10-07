import express from 'express';
const router = express.Router();

import { authenticateToken } from '../middleware/authMiddleware.js';
import { validate } from '../middleware/validateMiddleware.js';
import { getPayments, createPayment, updatePayment, deletePayment } from "../controllers/paymentController.js";
import { PaymentSchema } from '../controllers/paymentController.js';

router.get("/payment", authenticateToken, getPayments);
router.post("/payment", authenticateToken, validate(PaymentSchema), createPayment);
router.patch("/payment/:id", authenticateToken, validate(PaymentSchema), updatePayment);
router.delete("/payment/:id", authenticateToken, deletePayment);

export default router;