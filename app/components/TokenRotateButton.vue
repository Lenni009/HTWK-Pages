<script setup lang="ts">
import { rotateToken } from '~/utils/api';

const props = defineProps<{
  projectName: string;
  tokenId: number;
  tokenName: string;
}>();

const emit = defineEmits<{
  rotate: [token: string];
}>();

const confirm = useConfirm();
const toast = useToast();

function confirmRotate() {
  confirm.require({
    message: `Möchtest du den API-Token "${props.tokenName}" wirklich rotieren? Diese Aktion kann nicht rückgängig gemacht werden. Tools, die von diesem Token abhängig sind, funktionieren dann nicht mehr.`,
    header: 'Token rotieren',
    icon: 'oi oi-exclamation-triangle',
    rejectLabel: 'Abbrechen',
    rejectProps: {
      label: 'Abbrechen',
      severity: 'contrast',
      outlined: true,
    },
    acceptProps: {
      label: 'Rotieren',
      severity: 'danger',
    },
    async accept() {
      try {
        const { apiToken } = await rotateToken(props.projectName, props.tokenId);
        emit('rotate', apiToken);
        toast.add({
          severity: 'success',
          summary: 'Token rotiert',
          detail: `Token "${props.tokenName}" wurde rotiert`,
          life: 3000,
        });
      } catch {
        toast.add({
          severity: 'error',
          summary: 'Rotieren fehlgeschlagen',
          detail: `Token "${props.tokenName}" konnte nicht rotiert werden`,
          life: 3000,
        });
      }
    },
  });
}
</script>

<template>
  <Button
    v-tooltip.top="'Token rotieren'"
    aria-label="Token rotieren"
    icon="oi oi-sync"
    severity="danger"
    variant="outlined"
    @click="confirmRotate()"
  />
</template>
