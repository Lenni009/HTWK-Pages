import { maxProjectNameLength, projectNameRegex } from '../variables/constraints';
import { z } from 'zod';

export const projectNameSchema = z.string().nonempty().max(maxProjectNameLength).regex(projectNameRegex);
export const projectNameSchemaObject = z.object({ project: projectNameSchema });
