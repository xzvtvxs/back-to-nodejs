import { Router } from 'express';
import { registerController } from '../controllers/auth.js';

const route = Router();

route.post('/auth/register', registerController);
