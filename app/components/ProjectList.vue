<script setup lang="ts">
import { getProjects } from '@/utils/api';
import { unixTimestampSecondsToDate } from '#shared/utils/time';

const { data: projects, refresh } = await getProjects();
</script>

<template>
  <DataTable
    :value="projects"
    dataKey="name"
    removableSort
  >
    <template #empty>
      <div class="empty-table">
        <p>Noch keine Projekte erstellt.</p>
        <NewProject
          size="large"
          @create="refresh()"
        />
      </div>
    </template>
    <template #header>
      <div class="table-header">
        <h2>Meine Projekte</h2>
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
    ></Column>
    <Column
      field="url"
      header="URL"
      sortable
    >
    </Column>
    <Column
      field="size"
      header="Größe"
      sortable
    ></Column>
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
    <Column
      field="actions"
      header="Aktionen"
    >
      <template #body="slotProps">
        <div class="action-buttons">
          <Button
            icon="oi oi-pencil"
            aria-label="Projekt umbenennen"
            title="Projekt umbenennen"
          />
          <Button
            icon="oi oi-upload"
            aria-label="Dateien hochladen"
            title="Dateien hochladen"
          />
          <Button
            icon="oi oi-key"
            aria-label="API-Schlüssel"
            title="API-Schlüssel"
          />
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
  text-align: center;
  margin-block: 1rem;

  p {
    font-size: larger;
    margin-block: inherit;
  }
}

.table-header {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  justify-content: space-between;
  align-items: center;

  & > * {
    margin: 0;
  }
}

.action-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
</style>
