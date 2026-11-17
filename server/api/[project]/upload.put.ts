import { getProjectSize, getUsedAccountStorageQuota, getUserUploadLimit } from '#server/db/queries';
import { errors } from '#server/variables/errors';
import { maxFileAmount } from '#server/variables/file';
import { projectNameSchemaObject } from '#shared/schema/project';
import { saveFile } from '#server/utils/files';
import { updateProjectSize } from '#server/db/updates';
import { validateUserId } from '#server/utils/userId';

export default defineEventHandler(async (event) => {
  const { userId } = validateUserId(event.context);

  const [{ project: projectName }, files] = await Promise.all([
    getValidatedRouterParams(event, projectNameSchemaObject.parse),
    readMultipartFormData(event),
  ]);

  if (!files) throw errors.badRequest;
  if (files.length > maxFileAmount) throw errors.tooLarge;

  // enforce storage quota limits
  const [accountSize, projectSize, userUploadLimit] = await Promise.all([
    getUsedAccountStorageQuota(userId),
    getProjectSize(projectName, userId),
    getUserUploadLimit(userId),
  ]);
  const currentProjectSize = projectSize?.size ?? 0; // size is 0 bytes if project doesn't exist yet
  const totalFileSize = files.reduce((acc, cur) => acc + cur.data.byteLength, 0);
  const newAccountSize = accountSize - currentProjectSize + totalFileSize;
  if (newAccountSize > userUploadLimit) throw errors.tooLarge;

  const updatedProjectdata = await updateProjectSize(projectName, userId, totalFileSize);
  if (!updatedProjectdata) throw errors.notFound;

  const projectDirName = `${userId}/${projectName}`;
  await deleteDirectory(projectDirName); // delete dir to make sure no old files remain

  const filesSaved = files.map(async ({ filename, data }) => {
    if (!filename || !(data instanceof Buffer)) throw errors.badRequest;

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
