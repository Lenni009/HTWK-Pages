<script setup lang="ts">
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
  <hr />
  <footer class="footer">
    <NuxtLink :to="imprintUrl">Impressum</NuxtLink>
    <span>|</span>
    <NuxtLink :to="privacyUrl">Datenschutz</NuxtLink>
  </footer>
</template>

<style scoped>
.footer {
  margin-block: 3rem 2rem;
  display: flex;
  gap: 0.5rem;
  justify-content: center;
}
</style>
