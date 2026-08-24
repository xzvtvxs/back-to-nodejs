import { Router } from 'express';
import {
  getMeController,
  loginController,
  logoutController,
  refreshController,
  registerController,
} from '../controllers/auth.js';
import { authentification } from '../middlewares/authentification.js';

const route = Router();

route.post('/auth/register', registerController);
route.post('/auth/login', loginController);
route.post('/auth/refresh', refreshController);
route.post('/auth/logout', logoutController);
route.get('/auth/me', authentification, getMeController);

export default route;
