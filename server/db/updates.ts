import { and, eq } from 'drizzle-orm';
import { db } from './db';
import { projects } from './schema';

export async function updateProjectSize(projectName: string, userId: string, newSize: number) {
  await db
    .update(projects)
    .set({ size: newSize })
    .where(and(eq(projects.projectName, projectName), eq(projects.userId, userId)))
    .returning({ size: projects.size });
}
