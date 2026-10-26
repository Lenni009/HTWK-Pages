<script setup lang="ts">
defineProps<{
  projectName: string;
}>();

const isModalOpen = ref(false);
const toggleModal = useToggle(isModalOpen);
</script>

<template>
  <Button
    icon="oi oi-key"
    aria-label="API-Token"
    title="API-Token"
    @click="toggleModal()"
  />

  <Dialog
    v-model:visible="isModalOpen"
    :dismissableMask="true"
    :draggable="false"
    header="API-Token"
    modal
  >
    <template #default>
      <TokenManager
        v-if="isModalOpen"
        :project-name
      />
    </template>
  </Dialog>
</template>
