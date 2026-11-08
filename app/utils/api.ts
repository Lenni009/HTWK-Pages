// import { errorMessages } from '@/variables/toastMessages';

export async function createProject(projectName: string) {
  await $fetch(`/api/${projectName}/create`, {
    method: 'POST',
  });
}

export async function uploadFiles(formData: FormData, projectName: string) {
  await $fetch(`/api/${projectName}/upload`, {
    method: 'PUT',
    body: formData,
  });
}

export async function getProjects() {
  const { data, status, refresh } = await useFetch('/api/projects');

  if (!data.value && status.value === 'error') {
    // toast.add({ summary: errorMessages.projectsLoadFailed, severity: 'error', life: 3000 }); // FIXME: doesn't seem to work with SSR
  }

  return { data, refresh };
}

export async function deleteProject(projectName: string) {
  await $fetch(`/api/${projectName}/delete`, {
    method: 'DELETE',
  });
}

export async function renameProject(oldName: string, newName: string) {
  await $fetch(`/api/${oldName}/rename`, {
    method: 'POST',
    body: { project: newName }, // using this not quite intuitive name to be able to re-use the zod schema
  });
}

export async function getApiKeysForProject(projectName: string) {
  const { data, status, refresh } = await useFetch(`/api/${projectName}/keys/`);

  if (!data.value && status.value === 'error') {
    // toast.add({ summary: errorMessages.projectsLoadFailed, severity: 'error', life: 3000 }); // FIXME: doesn't seem to work with SSR
  }

  return { data, refresh };
}

export async function createToken(projectName: string, tokenName: string, expiresAt: number | null) {
  const tokenData = await $fetch(`/api/${projectName}/keys/create`, {
    method: 'POST',
    body: { tokenName, expiresAt },
  });

  return tokenData;
}

export async function revokeToken(projectName: string, tokenId: number) {
  await $fetch(`/api/${projectName}/keys/revoke`, {
    method: 'DELETE',
    body: { tokenId },
  });
}

export async function rotateToken(projectName: string, tokenId: number) {
  const tokenData = await $fetch(`/api/${projectName}/keys/rotate`, {
    method: 'POST',
    body: { tokenId },
  });

  return tokenData;
}
