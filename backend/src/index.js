import express from 'express';
import dotenv from 'dotenv';
dotenv.config();

const app = express();
app.listen(8080, ()=> console.log('Server is running on port 8080'));


// database connection
import mongoose from 'mongoose';
mongoose.connect(process.env.DB_URL)
.then(()=> console.log('Database connected !'))
.catch(()=> console.log('Database Not connected !'))

import cookieParser from 'cookie-parser';
import cors from 'cors'
app.use(cookieParser());
// console.log("FrontendConnect", process.env.DOMAIN )
app.use(cors({
    origin : process.env.DOMAIN,
    credentials: true,
}));

// app level middleware
import morgan from 'morgan';
app.use(morgan('dev'))
app.use(express.json());
app.use(express.urlencoded({extended: false}));

//route level middleware
import userRouter from './user/user.routes.js';
import TransactionRouter from './transaction/transaction.routes.js';
import DashboardRouter from './dashboard/dashboard.routes.js';
app.use("/api/user", userRouter);
app.use("/api/transaction", TransactionRouter);
app.use("/api/dashboard", DashboardRouter);