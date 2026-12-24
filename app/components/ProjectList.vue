<script setup lang="ts">
import { FilterMatchMode } from '@openvue/core/api';
import { buildProjectUrl } from '#shared/utils/url';
import { defaultMaxStoragePerUser } from '#shared/variables/file';
import { formatFileSize } from '~/utils/filesize';
import { getProjects } from '@/utils/api';
import { unixTimestampSecondsToDate } from '#shared/utils/time';

const { data: projectsData, refresh } = await getProjects();

const projects = computed(() => projectsData.value?.projects ?? []);

const quotaData = computed(() => ({
  totalQuota: projectsData.value?.totalQuota ?? defaultMaxStoragePerUser,
  usedQuota: projectsData.value?.usedQuota ?? 0,
}));

const { user } = useUserSession();
const userId = computed(() => user.value?.userId ?? '');

const getProjectUrl = (projectName: string) => buildProjectUrl(userId.value, projectName);

const filters = ref({
  projectName: { value: null, matchMode: FilterMatchMode.CONTAINS },
});
</script>

<template>
  <DataTable
    v-model:filters="filters"
    :rows="10"
    :value="projects"
    dataKey="projectName"
    paginator
    removableSort
  >
    <template #empty>
      <div class="empty-table text-center">
        <template v-if="projects?.length">
          <p>Keine Projekte gefunden</p>
        </template>
        <template v-else>
          <p>Noch keine Projekte erstellt.</p>
          <NewProject
            size="large"
            @create="refresh()"
          />
        </template>
      </div>
    </template>

    <template #header>
      <div class="table-header">
        <h2 class="m-0">Meine Projekte</h2>

        <search
          v-if="projects?.length"
          class="search-input"
        >
          <IconField>
            <InputIcon class="oi oi-search" />
            <InputText
              v-model="filters.projectName.value"
              placeholder="Durchsuchen"
            />
          </IconField>
        </search>

        <QuotaDisplay v-bind="quotaData" />
        <NewProject
          v-if="projects?.length"
          @create="refresh()"
        />
      </div>
    </template>
    <Column
      field="projectName"
      header="Name"
      sortable
    />
    <Column
      field="url"
      header="URL"
      sortable
    >
      <template #body="slotProps">
        <a
          :href="getProjectUrl(slotProps.data.projectName)"
          target="_blank"
          >{{ getProjectUrl(slotProps.data.projectName) }}</a
        >
      </template>
    </Column>
    <Column
      field="size"
      header="Größe"
      sortable
    >
      <template #body="slotProps">{{ formatFileSize(slotProps.data.size) }}</template>
    </Column>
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
      field="updatedAt"
      header="Aktualisiert"
      sortable
    >
      <template #body="slotProps">
        <NuxtTime :datetime="unixTimestampSecondsToDate(slotProps.data.updatedAt)" />
      </template>
    </Column>
    <Column header="Aktionen">
      <template #body="slotProps">
        <div class="action-buttons">
          <RenameButton
            :project-name="slotProps.data.projectName"
            @rename="refresh()"
          />
          <UploadHandleButton
            :project-name="slotProps.data.projectName"
            @upload="refresh()"
          />
          <TokenManagerButton :project-name="slotProps.data.projectName" />
          <DeleteProject
            :project-name="slotProps.data.projectName"
            @delete="refresh()"
          />
        </div>
      </template>
    </Column>
  </DataTable>
</template>

<style scoped>
.empty-table {
  margin-block: 1rem;

  p {
    font-size: larger;
    margin-block: inherit;
  }
}

.table-header {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  justify-content: space-between;
  align-items: center;
}

.search-input {
  margin-right: auto;
}
</style>
