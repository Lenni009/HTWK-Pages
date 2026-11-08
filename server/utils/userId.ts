import { errors } from '../variables/errors';
import { userIdSchema } from '../schema/userId';

export function validateUserId(context: H3EventContext) {
  const data = userIdSchema.safeParse(context);
  if (data.success) return data.data;
  throw errors.unauthorized;
}
