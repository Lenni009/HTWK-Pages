<script setup lang="ts">
const isDark = useDark({ attribute: 'data-theme' });
const toggleDark = useToggle(isDark);
const isMounted = useMounted();

// this is here so we don't get a hydration mismatch between server (light mode) and client (dark mode)
const icon = computed(() => `oi oi-${isMounted.value && isDark.value ? 'sun' : 'moon'}`);
</script>

<template>
  <Button
    :icon
    aria-label="Farbschema ändern"
    severity="contrast"
    title="Farbschema ändern"
    variant="outlined"
    @click="toggleDark()"
  />
</template>
