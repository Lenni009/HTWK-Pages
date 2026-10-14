<script setup lang="ts">
import { fileListToTree } from '~/utils/tree';

const {
  files: dirFiles,
  open: openDir,
  reset: resetDir,
} = useFileDialog({
  directory: true, // Select directories instead of files if set true
});

const nodes = computed(() => (dirFiles.value ? fileListToTree(dirFiles.value) : []));
</script>

<template>
  <Button
    @click="openDir()"
    label="Choose Dir"
  />
  <Button
    @click="resetDir()"
    severity="secondary"
    label="Reset Files"
  />

  <Tree :value="nodes" />
</template>
