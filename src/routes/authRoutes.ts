import { Router } from "express";

import { registerUser , loginUser } from "../controllers/authControllers.ts";

const authRouter = Router();

// register route
authRouter.post('/register' , registerUser );
// login route
authRouter.post('/login' , loginUser );
export default authRouter;