import 'dotenv/config';

import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import path from 'path';
import config from './config';
import router from './routes';
import errorHandler from './middlewares/error-handler';
import { requestLogger, errorLogger } from './middlewares/logger';

const app = express();

app.use(cors());
app.use(express.json());

app.use(requestLogger);

app.use(express.static(path.join(__dirname, 'public')));

app.use('/', router);

app.use(errorLogger);
app.use(errorHandler);

mongoose.connect(config.DB_ADDRESS)
  .then(() => {
    console.log('Успешное подключение к MongoDB');
    app.listen(config.PORT, () => {
      console.log(`Сервер запущен на порте ${config.PORT}`);
    });
  })
  .catch((err) => console.error('Ошибка подключения к MongoDB:', err));
