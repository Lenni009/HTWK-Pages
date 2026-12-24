import { dashboardUrl } from './env';
import { defineConfig } from 'vitepress';

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: 'HTWK Pages',
  description: 'Hosting für statische Webseiten',
  srcDir: 'docs',
  lang: 'de',
  cleanUrls: true,
  markdown: {
    container: {
      tipLabel: 'TIPP',
      warningLabel: 'WARNUNG',
      dangerLabel: 'ACHTUNG',
      infoLabel: 'INFO',
      detailsLabel: 'DETAILS',
    },
  },
  vite: {
    publicDir: '../public',
  },
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    search: {
      provider: 'local',
    },
    docFooter: { prev: 'Vorherige Seite', next: 'Nächste Seite' },
    darkModeSwitchLabel: 'Aussehen',
    lightModeSwitchTitle: 'Zum hellen Modus wechseln',
    darkModeSwitchTitle: 'Zum dunklen Modus wechseln',
    sidebarMenuLabel: 'Menü',
    returnToTopLabel: 'Zurück zum Anfang',

    editLink: {
      pattern: 'https://gitlab.dit.htwk-leipzig.de/htwk-software/htwk-pages/edit/main/docs/:path',
      text: 'Diese Seite auf GitLab bearbeiten',
    },

    nav: [
      { text: 'Home', link: '/', activeMatch: '^/$' },
      { text: 'Dokumentation', link: '/documentation', activeMatch: '/documentation' },
      { text: 'Dashboard', link: dashboardUrl },
    ],

    footer: {
      message: '<a href="/imprint">Impressum</a> | <a href="/privacy">Datenschutz</a>',
    },

    socialLinks: [
      { icon: 'gitlab', link: 'https://gitlab.dit.htwk-leipzig.de/htwk-software/htwk-pages' },
      { icon: 'discord', link: 'https://discord.gg/em8phdkMsz' },
    ],
  },
  head: [
    ['meta', { name: 'application-name', content: 'HTWK Pages' }],
    ['meta', { name: 'apple-mobile-web-app-title', content: 'HTWK Pages' }],
  ],

  transformPageData(pageData) {
    if (pageData.frontmatter.layout === 'home') {
      pageData.frontmatter.hero.actions[0].link = dashboardUrl;
    }
  },
});
