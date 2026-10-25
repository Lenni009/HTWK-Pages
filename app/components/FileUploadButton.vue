<script setup lang="ts">
import { uploadFiles } from '~/utils/api';

const props = defineProps<{
  projectName: string;
  filesToUpload: File[];
}>();

const emit = defineEmits(['upload']);

const toast = useToast();

const isLoading = ref(false);
const loadingIcon = computed(() => (isLoading.value ? 'oi oi-spin oi-spinner' : '')); // only show spinner while loading

const isUploadButtonDisabled = computed(() => !props.filesToUpload.length || isLoading.value || !props.projectName);

async function sendFiles() {
  const formData = new FormData();
  for (const file of props.filesToUpload) {
    formData.append('file', file, file.webkitRelativePath);
  }

  try {
    isLoading.value = true;
    await uploadFiles(formData, props.projectName);
    emit('upload');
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
    isLoading.value = false;
  }
}
</script>

<template>
  <Button
    :disabled="isUploadButtonDisabled"
    :icon="loadingIcon"
    iconPos="right"
    label="Hochladen"
    @click="sendFiles()"
  />
</template>
