import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import { limiter } from './middleWare/rateLimiter';
import { corsOptions } from './config/cors';   
import ProductsRouter from './routes/products.routes';
dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(helmet());
app.use(cors(corsOptions));  
app.use(express.json());
app.use(cookieParser());
app.use("/api/products", ProductsRouter);

import { connectDb } from './config/database';
import { syncModels } from './config/syncModels';
import CartRouter from './routes/cart.routes';
import { AuthRouter } from './routes/auth.routes';

app.use(limiter);


app.get('/', (_req: Request, res: Response) => {
   res.json({ message: 'Express + TypeScript backend is running' });
});

const NODE_ENV = process.env.NODE_ENV

connectDb()
syncModels()

// Health Check
app.get("/health", (req, res) => {
   res.json({
      status: "ok",
      timestamp: new Date().toISOString(),
      environment: NODE_ENV
   });
})


//Routes
app.use("/api/cart", CartRouter);
app.use("/api/auth", AuthRouter)

app.listen(port, () => {
   console.log(`Server running on http://localhost:${port}`);
});