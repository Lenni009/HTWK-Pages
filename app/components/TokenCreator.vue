<script setup lang="ts">
import { createToken } from '~/utils/api';
import { dateToUnixTimestampSeconds } from '#shared/utils/time';

const props = defineProps<{
  projectName: string;
}>();

const emit = defineEmits(['create']);

const isLoading = ref(false);

const tokenName = ref('');
const expirationDate = ref<Date | null>(null);
const expirationTimestampInSeconds = computed(() =>
  expirationDate.value instanceof Date ? dateToUnixTimestampSeconds(expirationDate.value) : null,
);

const minDate = new Date();
minDate.setDate(minDate.getDate() + 1);

const isTokenCreateButtonDisabled = computed(() => !tokenName.value || isLoading.value);

const loadingIcon = computed(() => `oi ${isLoading.value ? 'oi-spin oi-spinner' : 'oi-plus'}`); // only show spinner while loading

async function addToken() {
  // TODO: implement fully
  try {
    await createToken(props.projectName, tokenName.value, expirationTimestampInSeconds.value);
    emit('create');
  } catch {}
}
</script>

<template>
  <Panel
    header="Token erstellen"
    collapsed
    toggleable
  >
    <div class="inputs">
      <FloatLabel variant="in">
        <!-- TODO: give user feedback regarding input validation -->
        <InputText
          v-model="tokenName"
          id="tokenName"
          fluid
        />
        <label for="tokenName">Token-Name</label>
      </FloatLabel>

      <FloatLabel variant="in">
        <DatePicker
          v-model="expirationDate"
          :min-date
          dateFormat="dd.mm.yy"
          inputId="expirationDate"
          showClear
          showIcon
        />
        <label for="expirationDate">Ablaufdatum</label>
      </FloatLabel>
    </div>

    <Button
      :disabled="isTokenCreateButtonDisabled"
      :icon="loadingIcon"
      label="Hinzufügen"
      @click="addToken()"
    />
  </Panel>
</template>

<style scoped>
.inputs {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-block-end: 0.5rem;

  & > * {
    flex: 1;
  }
}
</style>
