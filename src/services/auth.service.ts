import { prisma } from '../config/prisma.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

export async function register(data:{name:string;email:string;password:string;role?:'admin'|'user'}) {
  const passwordHash = await bcrypt.hash(data.password, 10);
  const user = await prisma.user.create({
    data: { name: data.name, email: data.email, passwordHash, role: data.role ?? 'user' }
  });
  return user;
}

export async function login(email:string, password:string) {
  const user = await prisma.user.findUnique({ where: { email } });
  if(!user) throw Object.assign(new Error('Credenciales inválidas'), { status: 401 });
  const ok = await bcrypt.compare(password, user.passwordHash);
  if(!ok) throw Object.assign(new Error('Credenciales inválidas'), { status: 401 });
  const token = jwt.sign({ userId: user.id, role: user.role }, process.env.JWT_SECRET!, { expiresIn: '8h' });
  return { token, user: { id: user.id, role: user.role, name: user.name, email: user.email } };
}
