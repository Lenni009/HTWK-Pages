import { projects, users } from './schema';
import { db } from './db';

// store user id and name abbreviation
export async function storeUser(userId: string) {
  const userObj = { userId };
  await db.insert(users).values(userObj).onConflictDoNothing();
}

export async function createProject(projectName: string, userId: string) {
  const projectObj = { projectName, userId };
  const project = await db.insert(projects).values(projectObj).returning({
    projectName: projects.projectName,
    size: projects.size,
    createdAt: projects.createdAt,
    updatedAt: projects.updatedAt,
  });
  return project.at(0);
}
