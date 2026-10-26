<script setup lang="ts">
defineProps<{
  projectName: string;
}>();

const emit = defineEmits(['upload']);

const isModalOpen = ref(false);
const toggleModal = useToggle(isModalOpen);

const files = refManualReset<File[]>([]);
const resetFiles = () => files.reset();

watchEffect(() => {
  isModalOpen.value = Boolean(files.value.length);
});

const selectedFiles = ref<File[]>([]);

function afterUpload() {
  emit('upload');
  toggleModal();
}
</script>

<template>
  <FileSelectButton
    v-model="files"
    :project-name
  />

  <Dialog
    v-model:visible="isModalOpen"
    :dismissableMask="true"
    :draggable="false"
    header="Dateien hochladen"
    modal
    @hide="resetFiles()"
  >
    <template #default>
      <FileTree
        v-model="selectedFiles"
        :files
      />
    </template>

    <template #footer>
      <Button
        label="Abbrechen"
        severity="contrast"
        variant="outlined"
        @click="toggleModal()"
      />
      <FileUploadButton
        :files-to-upload="selectedFiles"
        :project-name
        @upload="afterUpload()"
      />
    </template>
  </Dialog>
</template>
