import { buildProjectUrl, validateUrl } from '#shared/utils/url';
import { errors } from '#server/variables/errors';
import { moveDirectory } from '#server/utils/files';
import { projectNameSchemaObject } from '#shared/schema/project';
import { renameProject } from '#server/db/updates';
import { validateUserId } from '#server/utils/userId';

export default defineEventHandler(async (event) => {
  const { userId } = validateUserId(event.context);

  const [{ project: oldName }, { project: newName }] = await Promise.all([
    getValidatedRouterParams(event, projectNameSchemaObject.parse),
    readValidatedBody(event, projectNameSchemaObject.parse),
  ]);

  const newProjectUrl = buildProjectUrl(userId, newName);
  const isNewUrlValid = validateUrl(newProjectUrl, newName);

  if (!isNewUrlValid) throw errors.badRequest;

  const oldProjectDirName = `${userId}/${oldName}`;
  const newProjectDirName = `${userId}/${newName}`;

  try {
    const updatedProjectData = await renameProject(oldName, newName, userId);
    if (!updatedProjectData?.projectName) throw errors.notFound;
    if (!updatedProjectData.size) return; // no files uploaded yet (or at least nothing important I guess), so we don't need to move anything
  } catch (error) {
    if (error === errors.notFound) throw errors.notFound;
    throw errors.conflict;
  }

  try {
    await moveDirectory(oldProjectDirName, newProjectDirName);
  } catch {
    await renameProject(newName, oldName, userId); // NoSonar revert db update
    throw errors.notFound;
  }
});
