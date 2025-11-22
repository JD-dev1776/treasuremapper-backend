import express, { Request, Response } from 'express';

const app = express();

app.use(express.json());

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ ok: true });
});

app.listen(3000, () => {
  console.log('Backend running on http://localhost:3000');
});

app.get('/', (_req: Request, res: Response) => {
  res.send('Welcome to TreasureMapper backend!');
});