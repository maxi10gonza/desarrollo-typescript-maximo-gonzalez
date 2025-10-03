import * as svc from '../services/auth.service.js';

export const register = async (req: any, res: any, next: any) => {
  try {
    if (!req.user || req.user.role !== 'admin')
      return res.status(403).json({ error: 'Solo admin puede registrar usuarios' });

    const user = await svc.register(req.body);
    res.status(201).json({ id: user.id, email: user.email, role: user.role });
  } catch (e: any) {
    if (e.code === 'P2002') e = Object.assign(new Error('Email ya existe'), { status: 409 });
    next(e);
  }
};

export const login = async (req: any, res: any, next: any) => {
  try {
    const r = await svc.login(req.body.email, req.body.password);
    res.json(r);
  } catch (e) { next(e); }
};
