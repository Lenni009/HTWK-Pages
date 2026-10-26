import { getProjectTokens } from '#server/db/queries';
import { projectNameSchemaObject } from '#shared/schema/project';
import { validateUserId } from '#server/utils/userId';

export default defineEventHandler(async (event) => {
  const { userId } = validateUserId(event.context);

  const { project: projectName } = await getValidatedRouterParams(event, projectNameSchemaObject.parse);

  const tokens = await getProjectTokens(projectName, userId);

  return tokens;
});
