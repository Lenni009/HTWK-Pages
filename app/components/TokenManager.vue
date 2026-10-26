<script setup lang="ts">
import { getApiKeysForProject } from '~/utils/api';
import { unixTimestampSecondsToDate } from '#shared/utils/time';

const props = defineProps<{
  projectName: string;
}>();

const { data: keys, refresh } = await getApiKeysForProject(props.projectName);

const tokenName = ref('');
const expirationDate = ref<Date | null>();

const minDate = new Date();
minDate.setDate(minDate.getDate() + 1);

const isTokenCreateButtonDisabled = computed(() => !tokenName.value);

async function addToken() {
  // TODO: implement me
}
</script>

<template>
  <div class="dialog-content">
    <Panel
      header="Token erstellen"
      collapsed
      toggleable
    >
      <div class="inputs">
        <FloatLabel variant="in">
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
        icon="oi oi-plus"
        label="Hinzufügen"
        @click="addToken()"
      />
    </Panel>

    <Panel
      :pt="{ contentWrapper: { class: 'table-wrapper' } }"
      header="Meine Token"
    >
      <DataTable
        :value="keys"
        dataKey="tokenId"
        scrollable
        removableSort
      >
        <template #empty>
          <p class="text-center">Noch keine Token erstellt.</p>
        </template>

        <Column
          field="tokenName"
          header="Name"
          sortable
        />
        <Column
          field="createdAt"
          header="Erstellt"
          sortable
        >
          <template #body="slotProps">
            <NuxtTime :datetime="unixTimestampSecondsToDate(slotProps.data.createdAt)" />
          </template>
        </Column>
        <Column
          field="expiresAt"
          header="Ablaufdatum"
          sortable
        >
          <template #body="slotProps">
            <NuxtTime :datetime="unixTimestampSecondsToDate(slotProps.data.expiresAt)" />
          </template>
        </Column>
        <Column
          field="lastUsed"
          header="Zuletzt verwendet"
          sortable
        >
          <template #body="slotProps">
            <NuxtTime :datetime="unixTimestampSecondsToDate(slotProps.data.lastUsed)" />
          </template>
        </Column>
        <Column header="Aktionen">
          <template>
            <div>
              <!-- TODO: implement me -->
              <Button label="Rotieren" />
              <Button label="Löschen" />
            </div>
          </template>
        </Column>
      </DataTable>
    </Panel>
  </div>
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

.dialog-content {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

:deep(.table-wrapper) {
  overflow-x: hidden;
}
</style>
