import { errors } from '#server/variables/errors';
import { getProjects } from '#server/db/queries';
import { publicProjectSchemaArr } from '../db/schema/db';

export default defineEventHandler(async (event) => {
  const { userId } = event.context;
  if (!userId || typeof userId !== 'string') throw errors.unauthorized;

  const projects = await getProjects(userId);

  // TODO: implement pagination https://gitlab.dit.htwk-leipzig.de/htwk-software/pages/-/work_items/12
  // parse the items at the end because that probably takes the most time
  const parsedProjects = publicProjectSchemaArr.parse(projects);

  return parsedProjects;
});
