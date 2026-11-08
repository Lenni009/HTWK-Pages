import { createSelectSchema } from 'drizzle-zod';
import { projects } from '../db/schema';

const selectProjectSchema = createSelectSchema(projects);

const publicProjectSchema = selectProjectSchema.omit({ userId: true });
export const publicProjectSchemaArr = publicProjectSchema.array();
