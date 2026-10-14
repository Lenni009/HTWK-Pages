<script setup lang="ts">
import { authRoute } from '@/variables/auth';

const { loggedIn: isLoggedIn, clear } = useUserSession();

async function logout() {
  await clear();
}
</script>

<template>
  <Button
    v-if="isLoggedIn"
    label="Logout"
    @click="logout"
  />

  <!-- this must be an a tag and not a NuxtLink. NuxtLink throws 404 -->
  <Button
    v-else
    :href="authRoute"
    as="a"
    class="login-button"
    icon="oi oi-user"
    label="Login"
  />
</template>

<style scoped>
.login-button {
  text-decoration: none;
}
</style>
