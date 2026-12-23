import { getProjects, getUsedAccountStorageQuota, getUserUploadLimit } from '#server/db/queries';
import { validateUserId } from '../utils/userId';

export default defineEventHandler(async (event) => {
  const { userId } = validateUserId(event.context);

  const [projects, usedQuota, totalQuota] = await Promise.all([
    getProjects(userId),
    getUsedAccountStorageQuota(userId),
    getUserUploadLimit(userId),
  ]);

  const projectsWithoutUserId = projects.map(({ userId: _userId, ...rest }) => ({ ...rest })); // remove userId

  return { projects: projectsWithoutUserId, usedQuota, totalQuota };
});
