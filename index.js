import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import CorsOptions from './config/CorsOptions.js';
import Limiter from './config/Limiter.js';
import Env from './config/Env.js';
import RegisterRoute from './routes/RegisterRoute.js';
import LoginRoute from './routes/LoginRoute.js';
import PostRoute from './routes/PostRoute.js';

const app = express();

app.use(Limiter);
app.use(cors(CorsOptions));
app.use(helmet())
app.use(express.json());

app.use('/register', RegisterRoute);
app.use('/login', LoginRoute);
app.use('/authorize', PostRoute);

app.listen(Env.port, () => console.log('Hosting on port ' + Env.port));