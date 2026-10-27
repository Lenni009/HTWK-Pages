<script setup lang="ts">
import { revokeToken } from '~/utils/api';

const props = defineProps<{
  projectName: string;
  tokenId: number;
  tokenName: string;
}>();

const emit = defineEmits(['revoke']);

const confirm = useConfirm();
const toast = useToast();

function confirmRevoke() {
  confirm.require({
    message: `Möchtest du den API-Token "${props.tokenName}" wirklich widerrufen? Diese Aktion kann nicht rückgängig gemacht werden. Tools, die von diesem Token abhängig sind, funktionieren dann nicht mehr.`,
    header: 'Token widerrufen',
    icon: 'oi oi-exclamation-triangle',
    rejectLabel: 'Abbrechen',
    rejectProps: {
      label: 'Abbrechen',
      severity: 'contrast',
      outlined: true,
    },
    acceptProps: {
      label: 'Widerrufen',
      severity: 'danger',
    },
    async accept() {
      try {
        await revokeToken(props.projectName, props.tokenId);
        emit('revoke');
        toast.add({
          severity: 'success',
          summary: 'Token widerrufen',
          detail: `Token "${props.tokenName}" wurde widerrufen`,
          life: 3000,
        });
      } catch {
        toast.add({
          severity: 'error',
          summary: 'Widerrufen fehlgeschlagen',
          detail: `Token "${props.tokenName}" konnte nicht widerrufen werden`,
          life: 3000,
        });
      }
    },
  });
}
</script>

<template>
  <Button
    v-tooltip.top="'Token widerrufen'"
    aria-label="Token widerrufen"
    icon="oi oi-trash"
    severity="danger"
    variant="outlined"
    @click="confirmRevoke()"
  />
</template>
