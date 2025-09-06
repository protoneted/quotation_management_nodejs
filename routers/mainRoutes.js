import {Router} from "express";
const router = Router();
import userRoutes from "./userRoutes.js";
import authRoutes from "./authRoutes.js";
import quotationRoutes from "./quotationRoutes.js";



router.use('/user',userRoutes);
router.use('/auth',authRoutes);
router.use('/quot',quotationRoutes);



export default router;