<script setup lang="ts">
import { deleteProject } from '@/utils/api';
import { useConfirm } from 'openvue/useconfirm';
import { useToast } from 'openvue/usetoast';

const props = defineProps<{
  projectName: string;
}>();

const emit = defineEmits(['delete']);

const confirm = useConfirm();
const toast = useToast();

function confirmDelete() {
  confirm.require({
    message: `Willst du das Projekt "${props.projectName}" wirklich löschen? Diese Aktion kann nicht rückgängig gemacht werden.`,
    header: 'Löschen bestätigen',
    icon: 'oi oi-exclamation-triangle',
    rejectLabel: 'Abbrechen',
    rejectProps: {
      label: 'Abbrechen',
      severity: 'contrast',
      outlined: true,
    },
    acceptProps: {
      label: 'Löschen',
      severity: 'danger',
    },
    async accept() {
      try {
        await deleteProject(props.projectName);
        emit('delete');
        toast.add({
          severity: 'success',
          summary: 'Projekt gelöscht',
          detail: `Projekt "${props.projectName}" wurde gelöscht`,
          life: 3000,
        });
      } catch {
        toast.add({
          severity: 'error',
          summary: 'Löschen fehlgeschlagen',
          detail: `Projekt "${props.projectName}" konnte nicht gelöscht werden`,
          life: 3000,
        });
      }
    },
  });
}
</script>

<template>
  <Button
    v-tooltip.top="'Löschen'"
    aria-label="Löschen"
    icon="oi oi-trash"
    severity="danger"
    @click="confirmDelete()"
  />
</template>
