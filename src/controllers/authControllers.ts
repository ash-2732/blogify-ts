import type { Request , Response } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/User.ts";

// register a new user
export const registerUser = async ( req: Request , res: Response ) => {
    try {
        const { name , email , password } = req.body as {
            name: string;
            email: string;
            password: string;
        };
        if( !name || !email || !password ){
            return res.status(400).json({ message: 'All fields are required' });
        }

        const existingUser = await User.findOne({email});
        if( existingUser ){
            return res.status(409).json({ message: 'User with this email already exists' });
        }

        const saltRounds = 10;
        const passwordHash = await bcrypt.hash( password , saltRounds );

        const user = await User.create({
            name,
            email,
            passwordHash
        });
        const token = jwt.sign({ userId: String( user._id) }, process.env.JWT_SECRET as string,{
            expiresIn: '7d'
        });

        return res.status(201).json({
            token,
            user:{
                id: String(user._id),
                name,
                email
            }
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: 'Internal Server Error' });
    }
}

// login user
export const loginUser = async ( req: Request , res: Response ) => {
    try {
        const { email , password } = req.body as {
            email: string;
            password: string;
        }
        if( !email || !password ){
            return res.status(400).json({
                message: 'All fields are required'
            });
        }

        const user = await User.findOne({ email });
        if( !user ){
            return res.status(401).json({
                message: 'Invalid email or password'
            })
        }

        const ok = await bcrypt.compare( password , user.passwordHash );
        if( !ok ){
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

        const token = jwt.sign({ id : String( user._id ) }, process.env.JWT_SECRET as string,{
            expiresIn: '7d'
        });

        return res.status(201).json({
            token,
            user:{
                id: String(user._id),
                name: user.name,
                email: user.email
            }
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: 'Internal Server Error' });
    }
}

export default { registerUser , loginUser };