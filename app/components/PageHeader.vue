<script setup lang="ts">
import LoginButton from './LoginButton.vue';
import ThemeSwitch from './ThemeSwitch.vue';

const route = useRoute();

const isInfoPage = computed(() => route.meta.isInfoPage);
const headerSlot = computed(() => (isInfoPage.value ? 'center' : 'start'));
</script>

<template>
  <Toolbar>
    <template
      #start
      v-if="isInfoPage"
    >
      <NuxtLink
        v-if="isInfoPage"
        to="/"
        >&larr; Zurück zur Hauptseite</NuxtLink
      >
    </template>
    <template #[headerSlot]>
      <NuxtLink
        class="h1-link"
        to="/"
        ><h1 class="m-0">Pages</h1></NuxtLink
      >
    </template>
    <template #end>
      <div class="action-buttons">
        <LoginButton />
        <ThemeSwitch />
      </div>
    </template>
  </Toolbar>
</template>

<style scoped>
.action-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.h1-link {
  text-decoration: none;
  color: inherit;
}
</style>
