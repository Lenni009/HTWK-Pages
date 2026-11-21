import { projectNameSchema } from '../schema/project';
import { z } from 'zod';

export const buildProjectUrl = (userId: string, projectName: string) =>
  `https://${useRuntimeConfig().public.landingPageUrl}/${userId}/${projectName}/`;

export const validateUrl = (fullUrl: string, projectName: string) =>
  !projectName || (z.httpUrl().validate(fullUrl) && projectNameSchema.validate(projectName));
