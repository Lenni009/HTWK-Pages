import { dirname, resolve, sep } from 'node:path';
import { mkdir, writeFile } from 'node:fs/promises';
import { errors } from '#server/variables/errors';
import { z } from 'zod';

const uploadDir = resolve('uploads/app');

export default defineEventHandler(async (event) => {
  const { userId } = event.context;
  if (!userId || typeof userId !== 'string') throw errors.unauthorized;

  const [{ project: projectName }, files] = await Promise.all([
    getValidatedRouterParams(event, z.object({ project: z.string().nonempty() }).parse),
    readMultipartFormData(event),
  ]);

  if (!files) throw errors.badRequest;

  files.forEach(async ({ filename, data }) => {
    if (!filename) throw errors.badRequest;

    // replace first directory of the path with `userId/projectName`
    const pathParts = filename.split('/');
    const pathWithoutRoot = pathParts.slice(1);
    const pathToStoreArr = [userId, projectName, ...pathWithoutRoot];
    const filePath = pathToStoreArr.join('/');
    await saveFile(filePath, data);
  });
});

async function saveFile(relativePath: string, content: Buffer) {
  const filePath = resolve(uploadDir, relativePath);

  // Prevent path traversal outside the upload directory.
  if (filePath !== uploadDir && !filePath.startsWith(uploadDir + sep)) {
    throw errors.badRequest;
  }

  await mkdir(dirname(filePath), { recursive: true });
  await writeFile(filePath, content);
}
