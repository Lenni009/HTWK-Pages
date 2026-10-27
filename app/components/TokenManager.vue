<script setup lang="ts">
import { getApiKeysForProject } from '~/utils/api';
import { unixTimestampSecondsToDate } from '#shared/utils/time';

const props = defineProps<{
  projectName: string;
}>();

const { data: keys, refresh } = await getApiKeysForProject(props.projectName);
</script>

<template>
  <div class="dialog-content">
    <TokenCreator
      :project-name
      @create="refresh"
    />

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
            <NuxtTime
              v-if="slotProps.data.expiresAt"
              :datetime="unixTimestampSecondsToDate(slotProps.data.expiresAt)"
            />
            <span v-else>-</span>
          </template>
        </Column>
        <Column
          field="lastUsed"
          header="Zuletzt verwendet"
          sortable
        >
          <template #body="slotProps">
            <NuxtTime
              v-if="slotProps.data.lastUsed"
              :datetime="unixTimestampSecondsToDate(slotProps.data.lastUsed)"
            />
            <span v-else>-</span>
          </template>
        </Column>
        <Column header="Aktionen">
          <template #body="slotProps">
            <div class="action-buttons">
              <TokenRotateButton
                :project-name="slotProps.data.projectName"
                :token-id="slotProps.data.tokenId"
                :token-name="slotProps.data.tokenName"
                @rotate="refresh()"
              />
              <TokenRevokeButton
                :project-name="slotProps.data.projectName"
                :token-id="slotProps.data.tokenId"
                :token-name="slotProps.data.tokenName"
                @revoke="refresh()"
              />
            </div>
          </template>
        </Column>
      </DataTable>
    </Panel>
  </div>
</template>

<style scoped>
.dialog-content {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

:deep(.table-wrapper) {
  overflow-x: hidden;
}
</style>
