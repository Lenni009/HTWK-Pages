<script setup lang="ts">
import type { TreeSelectionKeys } from 'openvue/tree';
import { fileListToTree } from '~/utils/tree';
import { uploadFiles } from '~/utils/api';

const props = defineProps<{
  projectName: string;
}>();

const toast = useToast();

const { files, open } = useFileDialog({
  directory: true, // Select directories instead of files if set true
});
const selectedKey = ref<TreeSelectionKeys>({});

// convert FileList | null to File[]
const fileArray = computed(() => [...(files.value ?? [])]);

const nodes = computed(() => fileListToTree(fileArray.value));
const nodesToDisplay = computed(() => nodes.value[0]?.children ?? []);

const selectedEntries = computed(() =>
  Object.entries(selectedKey.value)
    .filter((item) => item[1].checked)
    .map((item) => item[0]),
);

const selectedFiles = computed(() =>
  fileArray.value.filter((file) => selectedEntries.value.includes(file.webkitRelativePath)),
);

async function sendFiles() {
  const formData = new FormData();
  for (const file of selectedFiles.value) {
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
    label="Verzeichnis wählen"
    @click="open()"
  />

  <template v-if="nodesToDisplay.length">
    <p>Wähle die Dateien aus, die du hochladen möchtest:</p>
    <Tree
      v-model:selectionKeys="selectedKey"
      :value="nodesToDisplay"
      selectionMode="checkbox"
    />

    <Button
      :disabled="!selectedFiles.length || !projectName"
      label="Hochladen"
      @click="sendFiles()"
    />
  </template>
</template>
