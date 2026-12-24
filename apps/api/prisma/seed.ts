import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/prisma/client';
const connectionString = process.env.DATABASE_URL;
if (!connectionString) throw new Error('DATABASE_URL is required');
const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString }) });
async function main() {
  const email = process.env.SEED_ADMIN_EMAIL ?? 'admin@example.com';
  await prisma.user.upsert({ where: { email }, update: { role: 'ADMIN' }, create: { email, name: 'Starter Admin', role: 'ADMIN' } });
  console.info(`Seeded administrator: ${email}`);
}
main().catch((error) => { console.error(error); process.exitCode = 1; }).finally(async () => prisma.$disconnect());
