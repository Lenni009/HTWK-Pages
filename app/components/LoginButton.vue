<script setup lang="ts">
import { authRoute } from '@/variables/auth';

const { loggedIn: isLoggedIn, clear } = useUserSession();

async function logout() {
  await clear();
}
</script>

<template>
  <button
    v-if="isLoggedIn"
    @click="logout"
  >
    Logout
  </button>

  <!-- this must be an a tag and not a NuxtLink. NuxtLink throws 404 -->
  <a
    v-else
    :href="authRoute"
    class="outline login-button"
    role="button"
  >
    <Icon name="qlementine-icons:user-16" />
    <span>Login</span>
  </a>
</template>

<style scoped>
.login-button {
  display: flex;
  align-items: center;
  gap: 0.25rem;
}
</style>
