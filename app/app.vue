<script setup lang="ts">
const route = useRoute();

const isInfoPage = computed(() => route.meta.isInfoPage);
</script>

<template>
  <Toast position="top-center" />
  <div class="container">
    <PageHeader />
    <NuxtPage />
    <template v-if="!isInfoPage">
      <hr />
      <footer class="footer">
        <NuxtLink to="/imprint">Impressum</NuxtLink>
        <span>|</span>
        <NuxtLink to="/privacy">Datenschutz</NuxtLink>
      </footer>
    </template>
  </div>
</template>

<style scoped>
.footer {
  margin-block: 3rem 2rem;
  display: flex;
  gap: 0.5rem;
  justify-content: center;
}
</style>
