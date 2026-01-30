import express from "express";
import { getUserData } from "../controllers/userController.js";
import userAuth from "../middleware/userauth.js";

const userRouter = express.Router();

// Protected route
userRouter.get("/data", userAuth, getUserData); // uses JWT from cookie

export default userRouter;
