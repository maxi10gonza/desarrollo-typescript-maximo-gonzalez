import { Router } from 'express';
import { validate } from '../middlewares/validate.js';
import { RegisterDTO, LoginDTO } from '../dtos/auth.dto.js';
import * as ctrl from '../controllers/auth.controller.js';
import { auth } from '../middlewares/auth.js';

const r = Router();
r.post('/login', validate(LoginDTO), ctrl.login);
r.post('/register', auth, validate(RegisterDTO), ctrl.register); // protegido: valida rol en controller

export default r;
