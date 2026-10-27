export async function generateApiKey() {
  const keyLength = 32;
  const apiKey = crypto.getRandomValues(new Uint8Array(keyLength)).toBase64();
  const keyHash = await hashStringToBase64(apiKey);

  return { apiKey, keyHash };
}

export const assembleToken = (tokenId: number, apiKey: string) => `${tokenId}_${apiKey}`;
