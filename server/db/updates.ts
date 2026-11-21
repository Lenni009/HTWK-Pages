import { and, eq } from 'drizzle-orm';
import { apiTokens, projects } from './schema';
import { db } from './db';
import { getCurrentUnixTimestampInSeconds } from '../../shared/utils/time'; // not using an alias here so the cleanup script doesn't throw errors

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

export async function revokeToken(tokenId: number, projectName: string, userId: string) {
  const removedTokenData = await db
    .update(apiTokens)
    .set({ isRevoked: true })
    .where(and(eq(apiTokens.tokenId, tokenId), eq(apiTokens.userId, userId), eq(apiTokens.projectName, projectName)))
    .returning({ tokenName: apiTokens.tokenName, expiresAt: apiTokens.expiresAt });
  return removedTokenData.at(0);
}

export async function updateTokenLastUsed(tokenId: number, userId: string) {
  const removedTokenData = await db
    .update(apiTokens)
    .set({ lastUsed: getCurrentUnixTimestampInSeconds() })
    .where(and(eq(apiTokens.tokenId, tokenId), eq(apiTokens.userId, userId)))
    .returning({ lastUsed: apiTokens.lastUsed });
  return removedTokenData.at(0);
}
