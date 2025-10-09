import express from 'express';
import dotenv from 'dotenv';
import { connectDB } from './config/database.ts';

dotenv.config();


connectDB();
const app = express();

app.use(express.json());


app.get('/' , ( req , res ) => {
    res.status(200).send({
        message: 'Hello, World!'
    });
})

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});