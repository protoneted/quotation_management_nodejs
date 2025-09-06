import {Router} from "express";
import {createUser, deleteUserById, getAllUsers, getUserById, updateUserById} from "../controllers/userController.js";
import { authenticate, authorizeAdmin } from '../middlewares/authMiddleware.js';
const router = Router();

router.use(authenticate, authorizeAdmin);
router.route("/").post(createUser).get(getAllUsers)

router.get("/:id", getUserById)

router.patch("/:id", updateUserById)

router.delete("/:id", deleteUserById)


export default router;