import express from 'express';
import { registerAdmin, loginWithPass, logOut, refreshToken } from '../controllers/authController.js';
import {authenticate} from '../middlewares/authMiddleware.js';
const router = express.Router();

router.post('/register', registerAdmin);
router.post('/login', loginWithPass);
router.post('/logout', authenticate, logOut);

router.post('/refresh-token', refreshToken);



export default router;
