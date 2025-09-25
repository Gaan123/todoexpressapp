import 'dotenv/config';
import http from 'http';
import app from './app.js';
import { connectToDatabase } from './db.js';

const port = parseInt(process.env.PORT || '4000', 10);

async function start() {
  try {
    await connectToDatabase();
    const server = http.createServer(app);
    server.listen(port, () => {
      console.log(`API listening on http://localhost:${port}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

start();


