import jwt from 'jsonwebtoken';

export const auth = (req: any, res: any, next: any) => {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : null;
    if(!token) return res.status(401).json({error:'Token requerido'});
    try {
        req.user = jwt.verify(token, process.env.JWT_SECRET!);
        next();
    } catch {
        return res.status(401).json({error:'Token inválido'});
    }
};

export const authorize = (...roles:string[]) => (req:any, res:any, next:any) => {
    if(!req.user || !roles.includes(req.user.role))
        return res.status(403).json({error:'Permiso denegado'});
    next();
};
