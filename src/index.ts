import express from 'express';
import dotenv from 'dotenv';
import morgan from 'morgan';
import cors from 'cors';
import { connectDB } from './config/database.ts';
import authRouter from './routes/authRoutes.ts';
import blogRouter from './routes/blogRoutes.ts';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// routes

app.use('/api/v1/auth' , authRouter );
app.use('/api/v1/blogs' , blogRouter );

app.get('/' , ( req , res ) => {
    res.status(200).send({
        message: 'Hello, World!'
    });
})

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

// connect to database
connectDB().catch((error) => {
    console.error('Failed to connect to the database:', error);
});