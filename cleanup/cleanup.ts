import { join, resolve } from 'node:path';
import { readdir, rm, stat } from 'node:fs/promises';
import { db } from '../server/db/db.ts';
import { projects } from '../server/db/schema.ts';
import { updateProjectSize } from '../server/db/updates.ts';
import { uploadDir } from '../server/variables/file.ts';

// get db data
const projectList = await getAllProjects();

const buildFullPath = (path: string) => resolve(uploadDir, path);

const dbActions = Promise.allSettled(
  projectList.map(async ({ projectName, userId, size: dbSize }) => {
    const path = `${userId}/${projectName}`;
    const dirPath = buildFullPath(path);

    const dirExists = await directoryExists(dirPath);

    const dirSize = dirExists ? await getDirectorySize(dirPath) : 0;
    if (dirSize === dbSize) return; // if the size matches, do nothing

    // if the size doesn't match, update the db
    await updateProjectSize(projectName, userId, dirSize);
    // oxlint-disable-next-line no-console
    console.log(`Size of project "${path}" updated: Before: ${dbSize}; After: ${dirSize}`)
  }),
);

// build lists of projects in db and on disk
const projectPathsInDb = new Set(projectList.map(({ projectName, userId }) => `${userId}/${projectName}`));
const projectPathsOnDisk = await getAllProjectsOnDisk(uploadDir);

const diskActions = Promise.allSettled(
  projectPathsOnDisk.map(async (path) => {
    if (!projectPathsInDb.has(path)) {
      const dirPath = buildFullPath(path);
      await rm(dirPath, { recursive: true, force: true }); // delete projects that are on disk but not in db
      // oxlint-disable-next-line no-console
      console.log(`Project files removed: ${path}`);
    }
  }),
);

// wait for all promises to settle before exiting
const [dbResults, diskResults] = await Promise.all([dbActions, diskActions]);

for (const result of [...dbResults, ...diskResults]) {
  if (result.status === 'rejected') {
    console.error('Reconciliation error:', result.reason);
  }
}

// **********************************
// program ended, here are functions
// **********************************

async function directoryExists(path: string) {
  try {
    const stats = await stat(path);
    return stats.isDirectory();
  } catch (error) {
    if (typeof error === 'object' && error && 'code' in error && error.code === 'ENOENT') {
      return false;
    }
    throw error;
  }
}

async function getDirectorySize(dir: string) {
  const entries = await readdir(dir, { withFileTypes: true });

  const sizes = await Promise.all(
    entries.map(async (entry): Promise<number> => {
      const fullPath = join(dir, entry.name);

      if (entry.isDirectory()) {
        return getDirectorySize(fullPath);
      }

      if (entry.isFile()) {
        const stats = await stat(fullPath);
        return stats.size;
      }

      return 0;
    }),
  );

  return sizes.reduce((sum, size) => sum + size, 0);
}

async function getAllProjectsOnDisk(baseDir: string) {
  const users = await readdir(baseDir, { withFileTypes: true });

  const projectPaths = [];

  for (const user of users) {
    if (!user.isDirectory()) continue;

    const userDir = join(baseDir, user.name);
    const entries = await readdir(userDir, { withFileTypes: true });

    for (const entry of entries) {
      if (entry.isDirectory()) {
        projectPaths.push(`${user.name}/${entry.name}`);
      }
    }
  }

  return projectPaths;
}

async function getAllProjects() {
  const result = await db.select().from(projects);
  return result;
}
