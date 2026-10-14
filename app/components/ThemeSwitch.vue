<script setup lang="ts">
const isDark = useDark({ attribute: 'data-theme' });
const toggleDark = useToggle(isDark);

const icon = computed(() => `oi oi-${isDark.value ? 'sun' : 'moon'}`);
</script>

<template>
  <Button
    :icon
    aria-label="Farbschema ändern"
    title="Farbschema ändern"
    @click="toggleDark()"
  />
</template>
