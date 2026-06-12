import express, { json } from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import authRouter from './routers/auth.router';
import { AppDataSource } from './db/data-source';
import { errorHandler } from './middleware/error.middleware';
import { config } from './utils/config';
import notesRouter from './routers/notes.router';
import { ExpressValidator } from 'express-validator';

const app = express();

app.use(
  cors({
    origin: config.frontend.origin,
    credentials: true,
  }),
);
app.use(json());
app.use(cookieParser());

app.use('/auth', authRouter);
app.use('/notes', notesRouter);
app.use(errorHandler);

app.listen(3000, async () => {
  console.log('Server started');
  try {
    await AppDataSource.initialize();
    console.log('Data Source has been initialized!');
  } catch (error) {
    console.error('Error during Data Source initialization', error);
  }
});
