<script setup lang="ts">
import { uploadFiles } from '~/utils/api';

const props = defineProps<{
  projectName: string;
  filesToUpload: File[];
}>();

const toast = useToast();

async function sendFiles() {
  const formData = new FormData();
  for (const file of props.filesToUpload) {
    formData.append('file', file, file.webkitRelativePath);
  }

  try {
    await uploadFiles(formData, props.projectName);
    toast.add({
      severity: 'success',
      summary: 'Hochladen erfolgreich',
      detail: 'Alle Dateien erfolgreich hochgeladen',
      life: 3000,
    });
  } catch {
    toast.add({
      severity: 'error',
      summary: 'Hochladen fehlgeschlagen',
      detail: 'Die Dateien konnten nicht hochgeladen werden',
      life: 3000,
    });
  }
}
</script>

<template>
  <Button
    :disabled="!filesToUpload.length || !projectName"
    label="Hochladen"
    @click="sendFiles()"
  />
</template>
