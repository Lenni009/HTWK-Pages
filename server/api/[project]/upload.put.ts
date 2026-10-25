import { errors } from '#server/variables/errors';
import { getUsedAccountStorageQuota } from '#server/db/queries';
import { maxStoragePerUser } from '#shared/variables/file';
import { projectNameSchemaObject } from '#shared/schema/project';
import { saveFile } from '#server/utils/files';
import { updateProjectSize } from '#server/db/updates';

export default defineEventHandler(async (event) => {
  const { userId } = event.context;
  if (!userId || typeof userId !== 'string') throw errors.unauthorized;

  const [{ project: projectName }, files] = await Promise.all([
    getValidatedRouterParams(event, projectNameSchemaObject.parse),
    readMultipartFormData(event),
  ]);

  if (!files) throw errors.badRequest;

  // enforce storage quota limits
  const accountSize = await getUsedAccountStorageQuota(userId);
  const totalFileSize = files.reduce((acc, cur) => acc + cur.data.byteLength, 0);
  const newAccountSize = accountSize + totalFileSize;
  if (newAccountSize > maxStoragePerUser) throw errors.tooLarge;

  const updatedProjectdata = await updateProjectSize(projectName, userId, totalFileSize);
  if (!updatedProjectdata) throw errors.notFound;

  const projectDirName = `${userId}/${projectName}`;
  await deleteDirectory(projectDirName);

  const filesSaved = files.map(async ({ filename, data }) => {
    if (!filename) throw errors.badRequest;

    // replace first directory of the path with `userId/projectName`
    const pathParts = filename.split('/');
    const pathWithoutRoot = pathParts.slice(1);
    const pathToStoreArr = [userId, projectName, ...pathWithoutRoot];
    const filePath = pathToStoreArr.join('/');
    await saveFile(filePath, data);
  });
  await Promise.all(filesSaved);
  // oxlint-disable-next-line no-magic-numbers
  setResponseStatus(event, 201); // NoSonar

  return updatedProjectdata;
});
