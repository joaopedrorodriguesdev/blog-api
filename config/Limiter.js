import {rateLimit} from 'express-rate-limit';

const Limiter = rateLimit({
  windowMs: 1000,
  limit: 15,
  message: "Limite de requisições atingido",

});

export default Limiter;