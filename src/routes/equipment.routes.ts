import { Router } from 'express';
import { auth, authorize } from '../middlewares/auth.js';
import { validate } from '../middlewares/validate.js';
import { CreateEquipmentDTO, UpdateEquipmentDTO, UpdateStatusDTO } from '../dtos/equipment.dto.js';
import * as ctrl from '../controllers/equipment.controller.js';

const r = Router();
r.use(auth);

r.get('/', ctrl.list);
r.get('/:id', ctrl.getById);

r.post('/', authorize('admin'), validate(CreateEquipmentDTO), ctrl.create);
r.patch('/:id', authorize('admin'), validate(UpdateEquipmentDTO), ctrl.update);
r.delete('/:id', authorize('admin'), ctrl.remove);

r.patch('/:id/status', validate(UpdateStatusDTO), ctrl.updateStatusOwn);

export default r;
