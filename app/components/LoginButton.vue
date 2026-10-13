<script setup lang="ts">
import { authRoute } from '@/variables/auth';

const { loggedIn: isLoggedIn, clear } = useUserSession();

async function logout() {
  await clear();
  await navigateTo('/');
}
</script>

<template>
  <!-- this must be an a tag and not a NuxtLink. NuxtLink throws 404 -->
  <a
    v-if="!isLoggedIn"
    :href="authRoute"
    class="outline login-button"
    role="button"
  >
    <Icon name="qlementine-icons:user-16" />
    <span>Login</span>
  </a>

  <button
    v-else
    @click="logout"
  >
    Logout
  </button>
</template>

<style scoped>
.login-button {
  display: flex;
  align-items: center;
  gap: 0.25rem;
}
</style>
