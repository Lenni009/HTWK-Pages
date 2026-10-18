<script setup lang="ts">
const props = defineProps<{
  projectName: string;
}>();

const toast = useToast();

const { files, open } = useFileDialog({
  directory: true, // Select directories instead of files if set true
});

// convert FileList | null to File[]
const fileArray = computed(() => [...(files.value ?? [])]);

const selectedFiles = ref<File[]>([]);
</script>

<template>
  <Button
    icon="oi oi-upload"
    aria-label="Dateien hochladen"
    title="Dateien hochladen"
    @click="open()"
  />

  <FileTree
    v-model="selectedFiles"
    :files="fileArray"
  />

  <FileUploadButton
    :files-to-upload="selectedFiles"
    :project-name
  />
</template>
