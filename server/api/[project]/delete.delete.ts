import { deleteDirectory } from '#server/utils/files';
import { deleteProject } from '#server/db/deletes';
import { errors } from '#server/variables/errors';
import { projectNameSchemaObject } from '#shared/schema/project';
import { validateUserId } from '#server/utils/userId';

export default defineEventHandler(async (event) => {
  const { userId } = validateUserId(event.context);

  const { project: projectName } = await getValidatedRouterParams(event, projectNameSchemaObject.parse);

  const projectDirName = `${userId}/${projectName}`;
  await deleteDirectory(projectDirName);

  const deleted = await deleteProject(projectName, userId);
  if (!deleted.length) throw errors.notFound;
});
