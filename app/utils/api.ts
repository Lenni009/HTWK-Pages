export async function uploadFiles(formData: FormData) {
  await $fetch('/upload', {
    method: 'POST',
    body: formData,
  });
}
