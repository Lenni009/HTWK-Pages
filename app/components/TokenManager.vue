<script setup lang="ts">
import { getApiKeysForProject } from '~/utils/api';
import { unixTimestampSecondsToDate } from '#shared/utils/time';

const props = defineProps<{
  projectName: string;
}>();

const { data: keys, refresh } = await getApiKeysForProject(props.projectName);

const displayedToken = ref('');

function handleNewToken(token: string) {
  refresh();
  displayedToken.value = token;
}
</script>

<template>
  <TokenViewer v-model="displayedToken" />

  <DataTable
    :value="keys"
    dataKey="tokenId"
    scrollable
    removableSort
  >
    <template #empty>
      <p class="text-center">Noch keine Token erstellt.</p>
    </template>

    <template #header>
      <div class="header">
        <h3 class="m-0">Meine Token</h3>

        <TokenCreator
          :project-name
          @create="(token) => handleNewToken(token)"
        />
      </div>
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
            :project-name="props.projectName"
            :token-id="slotProps.data.tokenId"
            :token-name="slotProps.data.tokenName"
            @rotate="(token) => handleNewToken(token)"
          />
          <TokenRevokeButton
            :project-name="props.projectName"
            :token-id="slotProps.data.tokenId"
            :token-name="slotProps.data.tokenName"
            @revoke="refresh()"
          />
        </div>
      </template>
    </Column>
  </DataTable>
</template>

<style scoped>
.dialog-content {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.header {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 0.5rem;
}
</style>
