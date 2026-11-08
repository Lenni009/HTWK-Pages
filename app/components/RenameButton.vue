<script setup lang="ts">
import { renameProject } from '~/utils/api';
import { useToast } from 'openvue/usetoast';
import { z } from 'zod';

const props = defineProps<{
  projectName: string;
}>();

const emit = defineEmits(['rename']);

const toast = useToast();

const isModalOpen = ref(false);
const toggleModal = useToggle(isModalOpen);

const isLoading = ref(false);
const isDev = import.meta.env.DEV;

const location = useBrowserLocation();

const newProjectName = refManualReset(props.projectName);
const resetInput = () => newProjectName.reset();
const sanitisedInput = computed(() => newProjectName.value.replaceAll(' ', '_'));

const { user } = useUserSession();
const userId = computed(() => user.value?.userId);

const projectUrl = computed(() => `${location.value.origin}/${userId.value}/${sanitisedInput.value}`); // TODO: read prod url from env vars: https://gitlab.dit.htwk-leipzig.de/htwk-software/pages/-/work_items/6
const isValidUrl = computed(() => z.httpUrl().validate(projectUrl.value) || isDev);

const isRenameButtonDisabled = computed(() => !isValidUrl.value || isLoading.value);

const loadingIcon = computed(() => (isLoading.value ? 'oi oi-spin oi-spinner' : '')); // only show spinner while loading

async function submitForm() {
  try {
    isLoading.value = true;
    await renameProject(props.projectName, sanitisedInput.value);
    emit('rename');
    toast.add({
      life: 3000,
      severity: 'success',
      summary: `${props.projectName} erfolgreich zu ${sanitisedInput.value} umbenannt`,
    });
    toggleModal();
  } catch {
    toast.add({
      life: 3000,
      severity: 'error',
      summary: 'Projekt konnte nicht umbenannt werden',
      detail: `Der Name ${sanitisedInput.value} existiert möglicherweise bereits`,
    });
  }
  isLoading.value = false;
}
</script>

<template>
  <Button
    v-tooltip.top="'Umbenennen'"
    icon="oi oi-pencil"
    aria-label="Projekt umbenennen"
    @click="toggleModal()"
  />

  <Dialog
    v-model:visible="isModalOpen"
    :dismissableMask="true"
    :draggable="false"
    header="Projekt umbenennen"
    modal
    @hide="resetInput()"
  >
    <template #default>
      <form
        id="renameProject"
        @submit.prevent="submitForm()"
      >
        <FloatLabel variant="in">
          <InputText
            v-model.trim="newProjectName"
            :invalid="!isValidUrl"
            id="projectLabel"
            type="text"
            autofocus
            fluid
          />
          <label for="projectLabel">Neuer Projektname</label>
        </FloatLabel>
        <p>Die Seite wird unter folgender URL erreichbar sein:</p>
        <Tag :value="projectUrl" />
      </form>
    </template>

    <template #footer>
      <Button
        label="Abbrechen"
        severity="contrast"
        variant="outlined"
        @click="toggleModal()"
      />
      <Button
        :disabled="isRenameButtonDisabled"
        :icon="loadingIcon"
        form="renameProject"
        iconPos="right"
        label="Projekt umbenennen"
        type="submit"
      />
    </template>
  </Dialog>
</template>
