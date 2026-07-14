import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import helmet from 'helmet';
import { limiter } from './middleWare/rateLimiter';

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(helmet());
app.use(cors());
app.use(express.json());


app.use(limiter);

app.get('/', (_req: Request, res: Response) => {
   res.json({ message: 'Express + TypeScript backend is running' });
});

const NODE_ENV = process.env.NODE_ENV

// Health Check
app.get("/health", (req, res) => {
   res.json({
      status: "ok",
      timestamp: new Date().toISOString(),
      environment: NODE_ENV
   });
})

app.listen(port, () => {
   console.log(`Server running on http://localhost:${port}`);
});
