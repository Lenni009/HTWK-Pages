<script setup lang="ts">
import { z } from 'zod';

const isModalOpen = ref(false);
const toggleModal = useToggle(isModalOpen);

const location = useBrowserLocation();
const projectName = ref('');
const sanitisedProjectName = computed(() => projectName.value.replaceAll(' ', '_'));

const { user } = useUserSession();
const userId = computed(() => user.value?.userId);

const projectUrl = computed(() => `${location.value.origin}/${userId.value}/${sanitisedProjectName.value}`);
const isValidUrl = computed(() => z.httpUrl().validate(projectUrl.value));

const isDev = import.meta.env.DEV;

// disabled if url is invalid AND we are not in dev
// If we are in dev, the url is always invalid because `localhost` is not a valid hostname
const isCreateButtonDisabled = !isValidUrl && !isDev;

const isProjectCreated = ref(false);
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
      <template v-if="!isProjectCreated">
        <FloatLabel variant="in">
          <InputText
            v-model="projectName"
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

      <FileUploadButton
        v-else
        :projectName="sanitisedProjectName"
      />
    </template>

    <template #footer>
      <template v-if="!isProjectCreated">
        <Button
          :disabled="isCreateButtonDisabled"
          label="Projekt erstellen"
          @click="isProjectCreated = true"
        />
        <Button
          label="Abbrechen"
          severity="secondary"
          @click="toggleModal()"
        />
      </template>
    </template>
  </Dialog>
</template>
