import express, { Request, Response } from 'express';

const app = express();
const port = 8000;

// JSON Middleware
app.use(express.json());

// Root GET route
app.get('/', (req: Request, res: Response) => {
  res.json({ message: 'Welcome to the Classroom API!' });
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
