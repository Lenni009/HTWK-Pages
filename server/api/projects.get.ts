import { getProjects } from '#server/db/queries';
import { validateUserId } from '../utils/userId';

export default defineEventHandler(async (event) => {
  const { userId } = validateUserId(event.context);

  const projects = await getProjects(userId);

  const projectsWithoutUserId = projects.map(({ userId: _userId, ...rest }) => ({ ...rest })); // remove userId

  return projectsWithoutUserId;
});
