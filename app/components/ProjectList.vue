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
    <template #header>
      <NewProject @create="refresh()" />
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
.action-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
</style>
