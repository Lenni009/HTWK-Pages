import { createProject } from '#server/db/inserts';
import { errors } from '#server/variables/errors';
import { projectNameSchemaObject } from '#shared/schema/project';

export default defineEventHandler(async (event) => {
  const { userId } = event.context;
  if (!userId || typeof userId !== 'string') throw errors.unauthorized;

  const { project: projectName } = await getValidatedRouterParams(event, projectNameSchemaObject.parse);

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
