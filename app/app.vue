<script setup lang="ts">
const route = useRoute();

const isInfoPage = computed(() => route.meta.isInfoPage);

const config = useRuntimeConfig();
const buildUrlWithLandingPageBase = (path: string) => `https://${config.public.landingPageUrl}/${path}`;
const imprintUrl = buildUrlWithLandingPageBase('imprint');
const privacyUrl = buildUrlWithLandingPageBase('privacy');
</script>

<template>
  <Toast position="top-center" />
  <ConfirmDialog
    :draggable="false"
    :pt="{
      root: { class: 'confirm-dialog-wrapper' },
      message: { class: 'confirm-dialog-message' },
    }"
  />
  <PageHeader />
  <NuxtPage />
  <template v-if="!isInfoPage">
    <hr />
    <footer class="footer">
      <NuxtLink :to="imprintUrl">Impressum</NuxtLink>
      <span>|</span>
      <NuxtLink :to="privacyUrl">Datenschutz</NuxtLink>
    </footer>
  </template>
</template>

<style scoped>
.footer {
  margin-block: 3rem 2rem;
  display: flex;
  gap: 0.5rem;
  justify-content: center;
}
</style>
