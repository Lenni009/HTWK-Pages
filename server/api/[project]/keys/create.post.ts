import { errors } from '#server/variables/errors';
import { generateApiKey } from '#server/utils/token';
import { projectNameSchemaObject } from '#shared/schema/project';
import { storeToken } from '#server/db/inserts';
import { tokenRequest } from '#shared/schema/token';
import { validateUserId } from '#server/utils/userId';

export default defineEventHandler(async (event) => {
  const { userId } = validateUserId(event.context);

  const [{ project: projectName }, { tokenName, expiresAt }] = await Promise.all([
    getValidatedRouterParams(event, projectNameSchemaObject.parse),
    readValidatedBody(event, tokenRequest.parse),
  ]);

  const { apiKey, keyHash } = await generateApiKey();
  const tokenDetails = await storeToken(projectName, userId, tokenName, expiresAt, keyHash);

  if (!tokenDetails) throw errors.internalServerError;

  const apiToken = `${tokenDetails.tokenId}_${apiKey}`;
  return { tokenName, apiToken };
});
