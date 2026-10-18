import { dirname, resolve, sep } from 'node:path';
import { mkdir, writeFile } from 'node:fs/promises';
import { errors } from '#server/variables/errors';
import { uploadDir } from '../variables/file';

export async function saveFile(relativePath: string, content: Buffer) {
  const filePath = resolve(uploadDir, relativePath);

  // Prevent path traversal outside the upload directory.
  if (filePath !== uploadDir && !filePath.startsWith(uploadDir + sep)) {
    throw errors.badRequest;
  }

  await mkdir(dirname(filePath), { recursive: true });
  await writeFile(filePath, content);
}
