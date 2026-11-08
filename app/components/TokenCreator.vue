<script setup lang="ts">
import { createToken } from '~/utils/api';
import { dateToUnixTimestampSeconds } from '#shared/utils/time';

const props = defineProps<{
  projectName: string;
}>();

const emit = defineEmits<{
  create: [token: string];
}>();

const toast = useToast();

const op = useTemplateRef('popover');
const toggle = (event: Event) => op.value?.toggle(event);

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
  try {
    const tokenData = await createToken(props.projectName, tokenName.value, expirationTimestampInSeconds.value);
    emit('create', tokenData.apiToken);
    op.value?.hide(); // close popover
  } catch {
    toast.add({
      life: 3000,
      severity: 'error',
      summary: 'Token konnte nicht erstellt werden',
    });
  }
}
</script>

<template>
  <Button
    @click="toggle"
    label="Token erstellen"
  />

  <Popover ref="popover">
    <Fluid>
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

        <Button
          :disabled="isTokenCreateButtonDisabled"
          :icon="loadingIcon"
          label="Hinzufügen"
          @click="addToken()"
        />
      </div>
    </Fluid>
  </Popover>
</template>

<style scoped>
.inputs {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-block-end: 0.5rem;
}
</style>
