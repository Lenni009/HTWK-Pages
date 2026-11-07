<script setup lang="ts">
const displayedToken = defineModel<string>({ required: true });

const isTokenViewerOpen = computed(() => Boolean(displayedToken.value));

const { copy, copied } = useClipboard({ source: displayedToken });

const copyIcon = computed(() => `oi ${copied.value ? 'oi-check' : 'oi-copy'}`);

const buttonVariant = computed(() => (copied.value ? '' : 'outlined'));

function resetToken() {
  displayedToken.value = '';
}
</script>

<template>
  <Dialog
    v-model:visible="isTokenViewerOpen"
    :closable="false"
    :draggable="false"
    header="Neuer Token"
    modal
  >
    <template #default>
      <InputGroup>
        <IftaLabel>
          <Password
            :defaultValue="displayedToken"
            id="apiToken"
            disabled
            toggleMask
          />
          <label for="apiToken">API-Token</label>
        </IftaLabel>
        <Button
          v-tooltip.top="'Kopieren'"
          :icon="copyIcon"
          :variant="buttonVariant"
          severity="contrast"
          @click="copy()"
        />
      </InputGroup>
      <p class="save-note">Speichere den Token - du kannst später nicht mehr darauf zugreifen.</p>
    </template>

    <template #footer>
      <Button
        label="Schließen"
        severity="contrast"
        @click="resetToken()"
      />
    </template>
  </Dialog>
</template>

<style scoped>
.save-note {
  font-size: smaller;
  margin: 0;
  margin-block-start: 0.25rem;
}
</style>
