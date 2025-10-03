import 'dotenv/config';
import { prisma } from '../src/config/prisma.js';
import bcrypt from 'bcrypt';

async function main() {
  const email = 'admin@formotex.com';
  const exists = await prisma.user.findUnique({ where: { email } });
  if (exists) { console.log('Admin ya existe'); return; }

  const passwordHash = await bcrypt.hash('Admin1234!', 10);
  await prisma.user.create({
    data: { name: 'Admin', email, passwordHash, role: 'admin' }
  });
  console.log('Admin creado:', email, 'pass: Admin1234!');
}

main().finally(() => prisma.$disconnect());
