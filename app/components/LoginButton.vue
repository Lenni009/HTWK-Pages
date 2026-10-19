<script setup lang="ts">
import { authRoute } from '@/variables/auth';

const router = useRouter();

const { loggedIn: isLoggedIn, clear } = useUserSession();

async function logout() {
  await clear();
  globalThis.location.href = "https://example.com"; // TODO: redirect to landing page
}
</script>

<template>
  <Button
    v-if="isLoggedIn"
    label="Logout"
    severity="contrast"
    variant="outlined"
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
    severity="contrast"
    variant="outlined"
  />
</template>

<style scoped>
.login-button {
  text-decoration: none;
}
</style>
