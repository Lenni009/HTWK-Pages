import { and, eq } from 'drizzle-orm';
import { db } from './db';
import { getCurrentUnixTimestampInSeconds } from '#shared/utils/time';
import { projects } from './schema';

export async function updateProjectSize(projectName: string, userId: string, newSize: number) {
  const projectData = await db
    .update(projects)
    .set({ size: newSize, updatedAt: getCurrentUnixTimestampInSeconds() })
    .where(and(eq(projects.projectName, projectName), eq(projects.userId, userId)))
    .returning({ size: projects.size, updatedAt: projects.updatedAt });
  return projectData.at(0);
}
