import { desc, eq, sum } from 'drizzle-orm';
import { db } from './db';
import { projects } from './schema';

export async function getUsedAccountStorageQuota(userId: string) {
  const result = await db
    .select({ value: sum(projects.size) })
    .from(projects)
    .where(eq(projects.userId, userId));
  return Number.parseInt(result.at(0)?.value ?? '0');
}

export async function getProjects(userId: string) {
  const result = await db.select().from(projects).where(eq(projects.userId, userId)).orderBy(desc(projects.createdAt));
  return result;
}
