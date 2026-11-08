import { dirname, resolve, sep } from 'node:path';
import { mkdir, rename, rm, writeFile } from 'node:fs/promises';
import { errors } from '#server/variables/errors';
import { uploadDir } from '../variables/file';

function validatePath(relativePath: string) {
  const filePath = resolve(uploadDir, relativePath);

  // prevent path traversal outside the upload directory
  if (filePath !== uploadDir && !filePath.startsWith(uploadDir + sep)) {
    throw errors.badRequest;
  }

  return filePath;
}

export async function saveFile(relativePath: string, content: Buffer) {
  const filePath = validatePath(relativePath);
  await mkdir(dirname(filePath), { recursive: true });
  await writeFile(filePath, content);
}

export async function deleteDirectory(relativePath: string) {
  const dirPath = validatePath(relativePath);
  await rm(dirPath, { recursive: true, force: true });
}

export async function moveDirectory(from: string, to: string) {
  const oldPath = validatePath(from);
  const newPath = validatePath(to);
  await rename(oldPath, newPath);
}
