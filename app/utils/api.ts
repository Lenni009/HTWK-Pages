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
