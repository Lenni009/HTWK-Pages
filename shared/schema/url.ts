import { maxProjectNameLength, projectNameRegex } from '../variables/constraints';
import { z } from 'zod';

export const validateUrl = (fullUrl: string, inputPath: string) =>
  !inputPath ||
  (z.httpUrl().validate(fullUrl) && z.string().max(maxProjectNameLength).regex(projectNameRegex).validate(inputPath));
