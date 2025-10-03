import * as svc from '../services/equipment.service.js';

export const list = async (req: any, res: any, next: any) => {
  try { res.json(await svc.list(req.user)); } catch (e) { next(e); }
};

export const getById = async (req: any, res: any, next: any) => {
  try {
    const item = await svc.getById(req.params.id, req.user);
    if (!item) return res.status(404).json({ error: 'No encontrado' });
    res.json(item);
  } catch (e) { next(e); }
};

export const create = async (req: any, res: any, next: any) => {
  try { res.status(201).json(await svc.create(req.body)); }
  catch (e: any) {
    if (e.code === 'P2002') e = Object.assign(new Error('Serial duplicado'), { status: 409 });
    next(e);
  }
};

export const update = async (req: any, res: any, next: any) => {
  try { res.json(await svc.update(req.params.id, req.body)); } catch (e) { next(e); }
};

export const remove = async (req: any, res: any, next: any) => {
  try { await svc.remove(req.params.id); res.status(204).end(); } catch (e) { next(e); }
};

export const updateStatusOwn = async (req: any, res: any, next: any) => {
  try { res.json(await svc.updateStatusOwn(req.params.id, req.body.status, req.user)); } catch (e) { next(e); }
};
