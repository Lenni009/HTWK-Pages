<template>
  <Toolbar>
    <template #start>
      <NuxtLink
        class="h1-link"
        to="/"
        ><h1 class="m-0">HTWK Pages</h1></NuxtLink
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
.h1-link {
  text-decoration: none;
  color: inherit;
}
</style>
