<script setup lang="ts">
defineProps<{
  projectName: string;
}>();

const isModalOpen = ref(false);
const toggleModal = useToggle(isModalOpen);
</script>

<template>
  <Button
    v-tooltip.top="'API-Token'"
    icon="oi oi-key"
    aria-label="API-Token"
    @click="toggleModal()"
  />

  <Dialog
    v-model:visible="isModalOpen"
    :dismissableMask="true"
    :draggable="false"
    header="API-Token"
    modal
  >
    <div class="dialog-content">
      <div class="token-manager-modal-wrapper">
        <TokenManager
          v-if="isModalOpen"
          :project-name
        />
      </div>
    </div>
  </Dialog>
</template>

<style scoped>
.dialog-content {
  display: grid; /* this is necessary for the overflow to work. Only `grid` works, all other display values don't */

  .token-manager-modal-wrapper {
    overflow-x: auto; /* this cannot be merged into the class above */
  }
}
</style>
