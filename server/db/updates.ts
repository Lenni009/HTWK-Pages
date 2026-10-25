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

export async function renameProject(oldName: string, newName: string, userId: string) {
  const projectData = await db
    .update(projects)
    .set({ projectName: newName })
    .where(and(eq(projects.projectName, oldName), eq(projects.userId, userId)))
    .returning({ projectName: projects.projectName, size: projects.size });
  return projectData.at(0);
}
