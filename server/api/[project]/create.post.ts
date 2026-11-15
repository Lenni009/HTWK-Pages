import { buildProjectUrl, validateUrl } from '#shared/utils/url';
import { createProject } from '#server/db/inserts';
import { errors } from '#server/variables/errors';
import { projectNameSchemaObject } from '#shared/schema/project';
import { validateUserId } from '#server/utils/userId';

export default defineEventHandler(async (event) => {
  const { userId } = validateUserId(event.context);

  const { project: projectName } = await getValidatedRouterParams(event, projectNameSchemaObject.parse);

  const projectUrl = buildProjectUrl(userId, projectName);
  const isValidUrl = validateUrl(projectUrl, projectName);
  if (!isValidUrl) throw errors.badRequest;

  try {
    const project = await createProject(projectName, userId);

    if (!project) throw errors.conflict;

    // oxlint-disable-next-line no-magic-numbers
    setResponseStatus(event, 201); // NoSonar
    return project;
  } catch {
    throw errors.conflict; // throw conflict error if creation fails in db layer
  }
});
