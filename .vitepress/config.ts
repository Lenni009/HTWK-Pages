import { defineConfig } from 'vitepress';

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: 'Pages',
  description: 'Hosting für statische Webseiten',
  srcDir: 'docs',
  lang: 'de-DE',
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

    nav: [
      { text: 'Home', link: '/', activeMatch: '^/$' },
      { text: 'Dokumentation', link: '/documentation', activeMatch: '/documentation' },
    ],

    // nav: [
    //   { text: 'Home', link: '/' },
    //   { text: 'Examples', link: '/markdown-examples' },
    // ],

    // sidebar: [
    //   {
    //     text: 'Examples',
    //     items: [
    //       { text: 'Markdown Examples', link: '/markdown-examples' },
    //       { text: 'Runtime API Examples', link: '/api-examples' },
    //     ],
    //   },
    // ],

    footer: {
      message: '<a href="/imprint">Impressum</a> | <a href="/privacy">Datenschutz</a>',
    },

    socialLinks: [
      { icon: 'gitlab', link: 'https://gitlab.dit.htwk-leipzig.de/htwk-software/pages' },
      { icon: 'discord', link: 'https://discord.gg/em8phdkMsz' },
    ],
  },
});
