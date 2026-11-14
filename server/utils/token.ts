import { authHeaderName, authHeaderScheme } from '#shared/variables/auth';
import type { H3Event } from 'h3';
import { getTokenData } from '../db/queries';
import { z } from 'zod';

export async function generateApiKey() {
  const keyLength = 32;
  const apiKey = crypto.getRandomValues(new Uint8Array(keyLength)).toBase64();
  const keyHash = await hashStringToBase64(apiKey);

  return { apiKey, keyHash };
}

export const assembleToken = (tokenId: number, apiKey: string) => `${tokenId}_${apiKey}`;

export function disassembleToken(token: string) {
  const tokenParts = token.split('_');
  const tokenIdString = tokenParts.at(0);
  const apiKeyParts = tokenParts.slice(1).join('_');
  const tokenId = z.coerce.number().positive().parse(tokenIdString);
  const apiKey = z.string().nonempty().parse(apiKeyParts);

  return { tokenId, apiKey };
}

export async function extractTokenData(event: H3Event) {
  const authHeader = getRequestHeader(event, authHeaderName);
  const [scheme, token] = authHeader?.split(' ') ?? [];
  if (scheme !== authHeaderScheme || !token) return;
  const { tokenId, apiKey } = disassembleToken(token);
  const apiKeyHash = await hashStringToBase64(apiKey);
  const tokenData = await getTokenData(tokenId, apiKeyHash);
  return tokenData;
}
