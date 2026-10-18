import { z } from 'zod';

const projectNameSchema = z.string().nonempty();
export const projectNameSchemaObject = z.object({ project: projectNameSchema });
