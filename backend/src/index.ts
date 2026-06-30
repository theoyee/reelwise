import "dotenv/config";
import express from 'express';
import cors from 'cors';

import { recommendRouter } from './routes/recommended.route.ts';

const app = express()
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }));

app.use('/api/recommend', recommendRouter)

app.get('/health', (_req, res) => {
  res.json({ status: "okay" })
})


const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
  console.log(`backend is running on port, ${PORT}`);
}) 