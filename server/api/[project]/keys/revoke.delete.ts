import { apiTokenIdObjSchema } from '#server/schema/token';
import { errors } from '#server/variables/errors';
import { projectNameSchemaObject } from '#shared/schema/project';
import { revokeToken } from '#server/db/updates';

export default defineEventHandler(async (event) => {
  const { userId } = validateUserId(event.context);

  const [{ project: projectName }, { tokenId }] = await Promise.all([
    getValidatedRouterParams(event, projectNameSchemaObject.parse),
    readValidatedBody(event, apiTokenIdObjSchema.parse),
  ]);

  const oldTokenData = await revokeToken(tokenId, projectName, userId);
  if (!oldTokenData) throw errors.notFound;
});
