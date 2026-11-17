import { and, desc, eq, gt, isNull, or, sum } from 'drizzle-orm';
import { apiTokens, projects, users } from './schema';
import { db } from './db';
import { defaultMaxStoragePerUser } from '#shared/variables/file';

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

export async function getProjectSize(projectName: string, userId: string) {
  const result = await db
    .select({ size: projects.size })
    .from(projects)
    .where(and(eq(projects.projectName, projectName), eq(projects.userId, userId)));
  return result.at(0);
}

export async function getUserUploadLimit(userId: string) {
  const result = await db.select({ uploadLimit: users.uploadLimit }).from(users).where(eq(users.userId, userId));
  return result.at(0)?.uploadLimit ?? defaultMaxStoragePerUser;
}

export async function getProjectTokens(projectName: string, userId: string) {
  const result = await db
    .select({
      tokenId: apiTokens.tokenId,
      tokenName: apiTokens.tokenName,
      createdAt: apiTokens.createdAt,
      expiresAt: apiTokens.expiresAt,
      lastUsed: apiTokens.lastUsed,
    })
    .from(apiTokens)
    .where(
      and(
        eq(apiTokens.projectName, projectName),
        eq(apiTokens.userId, userId),
        eq(apiTokens.isRevoked, false), // token must not be revoked
        or(isNull(apiTokens.expiresAt), gt(apiTokens.expiresAt, getCurrentUnixTimestampInSeconds())), // token must not have expired
      ),
    )
    .orderBy(desc(apiTokens.createdAt));
  return result;
}

export async function getTokenData(tokenId: number, tokenHash: string) {
  const result = await db
    .select()
    .from(apiTokens)
    .where(
      and(
        eq(apiTokens.tokenId, tokenId),
        eq(apiTokens.tokenHash, tokenHash),
        eq(apiTokens.isRevoked, false), // token must not be revoked
        or(isNull(apiTokens.expiresAt), gt(apiTokens.expiresAt, getCurrentUnixTimestampInSeconds())), // token must not have expired
      ),
    );
  return result.at(0);
}
