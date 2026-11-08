import { and, eq } from 'drizzle-orm';
import { db } from './db';
import { projects } from './schema';

export async function deleteProject(projectName: string, userId: string) {
  const deleted = await db
    .delete(projects)
    .where(and(eq(projects.projectName, projectName), eq(projects.userId, userId)))
    .returning();
  return deleted;
}
