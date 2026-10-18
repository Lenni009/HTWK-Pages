import { errors } from '#server/variables/errors';
import { getProjects } from '#server/db/queries';

export default defineEventHandler(async (event) => {
  const { userId } = event.context;
  if (!userId || typeof userId !== 'string') throw errors.unauthorized;

  const projects = await getProjects(userId);

  return projects;
});
