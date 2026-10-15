<script setup lang="ts">
import type { TreeSelectionKeys } from 'openvue/tree';
import { fileListToTree } from '~/utils/tree';
import { uploadFiles } from '~/utils/api';

const toast = useToast();

const { files: dirFiles, open: openDir } = useFileDialog({
  directory: true, // Select directories instead of files if set true
});

const nodes = computed(() => (dirFiles.value ? fileListToTree(dirFiles.value) : []));
const nodesToDisplay = computed(() => nodes.value[0]?.children ?? []);

const selectedKey = ref<TreeSelectionKeys>({});

const selectedEntries = computed(() =>
  Object.entries(selectedKey.value)
    .filter((item) => item[1].checked)
    .map((item) => item[0]),
);

const selectedFiles = computed(() =>
  [...(dirFiles.value ?? [])].filter((file) => selectedEntries.value.includes(file.webkitRelativePath)),
);

async function sendFiles() {
  const formData = new FormData();
  for (const file of selectedFiles.value) {
    formData.append('file', file, file.webkitRelativePath);
  }

  await uploadFiles(formData);
  toast.add({
    severity: 'success',
    summary: 'Hochladen erfolgreich',
    detail: 'Alle Dateien erfolgreich hochgeladen',
    life: 3000,
  });
}
</script>

<template>
  <Button
    label="Verzeichnis wählen"
    @click="openDir()"
  />

  <template v-if="nodesToDisplay.length">
    <p>Wähle die Dateien aus, die du hochladen möchtest:</p>
    <Tree
      v-model:selectionKeys="selectedKey"
      :value="nodesToDisplay"
      selectionMode="checkbox"
    />

    <Button
      :disabled="!selectedFiles.length"
      label="Hochladen"
      @click="sendFiles()"
    />
  </template>
</template>
