<script setup lang="ts">
const { files, open } = useFileDialog({
  directory: true, // Select directories instead of files if set true
});

const model = defineModel<File[]>();

// convert FileList | null to File[]
const fileArray = computed(() => [...(files.value ?? [])]);

syncRefs(fileArray, model);
</script>

<template>
  <Button
    icon="oi oi-upload"
    aria-label="Dateien hochladen"
    title="Dateien hochladen"
    @click="open()"
  />
</template>
