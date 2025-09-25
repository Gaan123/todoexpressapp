import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import todosRouter from './routes/todos.js';
import { errorHandler, notFoundHandler } from './middleware/error.js';

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/todos', todosRouter);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;


