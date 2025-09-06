import express from 'express';
import mainRoutes from './routers/mainRoutes.js';
import {connectDb} from './config/db.js';
import dotenv from "dotenv";
import cookieParser from 'cookie-parser';
dotenv.config();

const app = express();

app.use(express.json());
app.use(cookieParser());

app.use('/api', mainRoutes);

connectDb().then(() => {
    app.listen(process.env.PORT || 7070,'0.0.0.0', () => {
        console.log(`server running on ${process.env.PORT}, mongoDB connected successfully`);
    })
}).catch(() => {
    console.log("mongoDB failed");

})
