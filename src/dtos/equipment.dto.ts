import { z } from 'zod';

export const CreateEquipmentDTO = z.object({
  serial: z.string().min(3),
  name: z.string(),
  type: z.string(),
  brand: z.string(),
  model: z.string(),
  location: z.string(),
  purchaseDate: z.string().datetime().optional(),
  warrantyEnd: z.string().datetime().optional(),
  assignedToId: z.string().cuid().optional(),
  status: z.enum(['available','assigned','in_repair','retired']).optional(),
  notes: z.string().optional()
});

export const UpdateEquipmentDTO = CreateEquipmentDTO.partial();

export const UpdateStatusDTO = z.object({
  status: z.enum(['available','assigned','in_repair','retired'])
});
