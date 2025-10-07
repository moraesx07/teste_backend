import express from 'express';
const router = express.Router();

import { authenticateToken } from '../middleware/authMiddleware.js';
import { validate } from '../middleware/validateMiddleware.js';
import {getUsers, createUser, deleteUser, updateUser,updateUserRole} from "../controllers/userController.js";
import { userSchema, roleSchema } from '../controllers/userController.js';

router.get("/user", authenticateToken, getUsers);
router.post("/user", authenticateToken, validate(userSchema), createUser);
router.delete("/user/:id", authenticateToken, deleteUser);
router.patch("/user/:id", authenticateToken, validate(userSchema), updateUser);
router.patch("/user/role/:id", authenticateToken, validate(roleSchema), updateUserRole);
export default router;