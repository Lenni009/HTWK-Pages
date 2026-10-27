import { and, eq } from 'drizzle-orm';
import { apiTokens, projects } from './schema';
import { db } from './db';
import { getCurrentUnixTimestampInSeconds } from '#shared/utils/time';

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

export async function rotateToken(tokenId: number, newTokenHash: string) {
  await db.update(apiTokens).set({ tokenHash: newTokenHash }).where(eq(apiTokens.tokenId, tokenId));
}
