<script setup lang="ts">
import type { TreeSelectionKeys } from 'openvue/tree';
import { filesToTree } from '@/utils/tree';

const props = defineProps<{
  files: File[];
}>();

const model = defineModel<File[]>();

const selectedKey = ref<TreeSelectionKeys>({});

const nodes = computed(() => filesToTree(props.files));
const nodesToDisplay = computed(() => nodes.value[0]?.children ?? []);

const selectedEntries = computed(() =>
  Object.entries(selectedKey.value)
    .filter((item) => item[1].checked)
    .map((item) => item[0]),
);

const selectedFiles = computed(() =>
  props.files.filter((file) => selectedEntries.value.includes(file.webkitRelativePath)),
);

syncRefs(selectedFiles, model);
</script>

<template>
  <p>Wähle die Dateien aus, die du hochladen möchtest:</p>
  <Tree
    v-model:selectionKeys="selectedKey"
    :value="nodesToDisplay"
    selectionMode="checkbox"
  />
</template>
