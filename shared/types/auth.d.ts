// https://github.com/atinux/nuxt-auth-utils?tab=readme-ov-file#server-utils
declare module '#auth-utils' {
  interface User {
    userId: string;
  }
}

// oxlint-disable-next-line unicorn/require-module-specifiers -- this is here so TS doesn't throw up in keycloak.get.ts
export {};
