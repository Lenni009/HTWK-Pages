import { getProjects } from '#server/db/queries';
import { publicProjectSchemaArr } from '../db/schema/db';
import { validateUserId } from '../utils/userId';

export default defineEventHandler(async (event) => {
  const { userId } = validateUserId(event.context);

  const projects = await getProjects(userId);

  // TODO: implement pagination https://gitlab.dit.htwk-leipzig.de/htwk-software/pages/-/work_items/12
  // parse the items at the end because that probably takes the most time
  const parsedProjects = publicProjectSchemaArr.parse(projects);

  return parsedProjects;
});
