// @ts-check
const {themes: prismThemes} = require('prism-react-renderer');

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Campaign Wiki',
  tagline: 'A shared world of adventure',
  favicon: 'img/favicon.ico',

  url: 'https://nerdytoddgerdy.github.io',
  baseUrl: '/campaign-wiki/',

  organizationName: 'NerdyToddGerdy',
  projectName: 'campaign-wiki',
  deploymentBranch: 'gh-pages',
  trailingSlash: false,

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: require.resolve('./sidebars.js'),
          routeBasePath: '/',
        },
        blog: false,
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/social-card.jpg',
      colorMode: {
        defaultMode: 'dark',
        disableSwitch: false,
        respectPrefersColorScheme: false,
      },
      navbar: {
        title: 'Campaign Wiki',
        items: [
          {
            href: 'https://nerdygerdy.net/',
            label: 'Nerdy Gerdy Games',
            position: 'right',
            target: '_self',
          },
          {
            type: 'docSidebar',
            sidebarId: 'wikiSidebar',
            position: 'left',
            label: 'Wiki',
          },
          {
            href: 'https://github.com/NerdyToddGerdy/campaign-wiki',
            label: 'GitHub',
            position: 'right',
          },
        ],
        style: 'dark',
      },
      footer: {
        style: 'dark',
        copyright: `Copyright © ${new Date().getFullYear()} Campaign Wiki. Built with Docusaurus.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

module.exports = config;
