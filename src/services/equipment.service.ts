import { prisma } from '../config/prisma.js';

export function list(user:any) {
  if(user.role === 'admin') return prisma.equipment.findMany();
  return prisma.equipment.findMany({ where: { assignedToId: user.userId } });
}

export function getById(id:string, user:any) {
  if(user.role === 'admin') return prisma.equipment.findUnique({ where: { id } });
  return prisma.equipment.findFirst({ where: { id, assignedToId: user.userId } });
}

export function create(data:any) {
  return prisma.equipment.create({ data });
}

export function update(id:string, data:any) {
  return prisma.equipment.update({ where:{ id }, data });
}

export async function remove(id:string) {
  await prisma.assignmentHistory.deleteMany({ where: { equipmentId: id } }).catch(()=>{});
  return prisma.equipment.delete({ where:{ id } });
}

export async function updateStatusOwn(id:string, status:any, user:any) {
  const eq = await prisma.equipment.findUnique({ where:{ id } });
  if(!eq) throw Object.assign(new Error('Equipo no encontrado'), { status:404 });
  if(user.role !== 'admin' && eq.assignedToId !== user.userId)
    throw Object.assign(new Error('No autorizado'), { status:403 });
  return prisma.equipment.update({ where:{ id }, data:{ status } });
}
