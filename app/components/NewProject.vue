<script setup lang="ts">
import { createProject } from '~/utils/api';
import { z } from 'zod';

const emit = defineEmits(['create']);

const toast = useToast();

const isModalOpen = ref(false);
const toggleModal = useToggle(isModalOpen);

const isLoading = ref(false);

const location = useBrowserLocation();
const projectName = ref('');
const sanitisedProjectName = computed(() => projectName.value.replaceAll(' ', '_'));

const { user } = useUserSession();
const userId = computed(() => user.value?.userId);

const projectUrl = computed(() => `${location.value.origin}/${userId.value}/${sanitisedProjectName.value}`); // TODO: read prod url from env vars: https://gitlab.dit.htwk-leipzig.de/htwk-software/pages/-/work_items/6
const isValidUrl = computed(() => z.httpUrl().validate(projectUrl.value));

const isDev = import.meta.env.DEV;

// disabled if url is invalid AND we are not in dev
// If we are in dev, the url is always invalid because `localhost` is not a valid domain according to zod's domain regex
const isCreateButtonDisabled = computed(() => (!isValidUrl.value && !isDev) || isLoading.value);

const loadingIcon = computed(() => (isLoading.value ? 'oi oi-spin oi-spinner' : '')); // only show spinner while loading

async function submitForm() {
  try {
    isLoading.value = true;
    await createProject(projectName.value);
    emit('create');
    toast.add({
      life: 3000,
      severity: 'success',
      summary: `${projectName.value} erfolgreich erstellt`,
    });
    closeModal();
  } catch {
    toast.add({
      life: 3000,
      severity: 'error',
      summary: 'Projekt konnte nicht erstellt werden',
      detail: `Der Name ${projectName.value} existiert möglicherweise bereits`,
    });
  }
  isLoading.value = false;
}

function closeModal() {
  projectName.value = ''; // reset input
  toggleModal(false); // closes modal
}
</script>

<template>
  <Button
    label="Neues Projekt"
    icon="oi oi-plus-circle"
    @click="toggleModal()"
  />
  <Dialog
    v-model:visible="isModalOpen"
    :dismissableMask="true"
    :draggable="false"
    header="Neues Projekt anlegen"
    modal
  >
    <template #default>
      <FloatLabel variant="in">
        <InputText
          v-model.trim="projectName"
          :invalid="!isValidUrl"
          id="projectLabel"
          type="text"
          fluid
        />
        <label for="projectLabel">Projektname</label>
      </FloatLabel>
      <p>Die Seite wird unter folgender URL erreichbar sein:</p>
      <Tag :value="projectUrl" />
    </template>

    <template #footer>
      <Button
        :disabled="isCreateButtonDisabled"
        :icon="loadingIcon"
        iconPos="right"
        label="Projekt erstellen"
        @click="submitForm()"
      />
      <Button
        label="Abbrechen"
        severity="secondary"
        @click="closeModal()"
      />
    </template>
  </Dialog>
</template>
