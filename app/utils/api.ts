export async function uploadFiles(formData: FormData, projectName: string) {
  await $fetch(`/api/upload/${projectName}`, {
    method: 'POST',
    body: formData,
  });
}
