import { errors } from '#server/variables/errors';
import { getProjectTokens } from '#server/db/queries';
import { projectNameSchemaObject } from '~~/shared/schema/project';

export default defineEventHandler(async (event) => {
  const { userId } = event.context;
  if (!userId || typeof userId !== 'string') throw errors.unauthorized;

  const { project: projectName } = await getValidatedRouterParams(event, projectNameSchemaObject.parse);

  const tokens = await getProjectTokens(projectName, userId);

  return tokens;
});
