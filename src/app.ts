import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import morgan from 'morgan';
import 'express-async-errors';
import routes from './routes';
import { errorHandler } from './middleware/error.middleware';

export const createApp = () => {
  const app = express();


  app.use(helmet());
  app.use(cors());
  app.use(morgan('dev'));
  app.use(express.json({ limit: '5mb' }));


  app.get('/', (req, res) => res.send('Scale & Sell API is running'));

 
  app.use('/api', routes);


  app.use(errorHandler);

  return app;
};
