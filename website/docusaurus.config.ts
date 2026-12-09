import { themes as prismThemes } from 'prism-react-renderer'
import type { Config } from '@docusaurus/types'
import type * as Preset from '@docusaurus/preset-classic'

const config: Config = {
  title: 'BizInvento',
  tagline: 'Documentación de la aplicación',
  favicon: 'img/favicon.png',

  url: 'https://bizinvento.example.com',
  baseUrl: '/',

  organizationName: 'bizinvento',
  projectName: 'bizinvento',

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'es',
    locales: ['es']
  },

  presets: [
    [
      'classic',
      {
        docs: {
          path: '../docs',
          routeBasePath: 'docs',
          sidebarPath: './sidebars.ts'
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css'
        }
      } satisfies Preset.Options
    ]
  ],

  themeConfig: {
    navbar: {
      title: 'BizInvento',
      logo: {
        alt: 'BizInvento',
        src: 'img/logo.png'
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'docs',
          position: 'left',
          label: 'Documentación'
        }
      ]
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Documentación',
          items: [
            { label: 'Inicio', to: '/docs/inicio/instalacion' },
            { label: 'Arquitectura', to: '/docs/arquitectura/vision-general' },
            { label: 'Funcionalidades', to: '/docs/funcionalidades/panel-principal' },
            { label: 'Referencia', to: '/docs/referencia/esquema-bd' }
          ]
        }
      ],
      copyright: `Copyright © ${new Date().getFullYear()} BizInvento.`
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula
    }
  } satisfies Preset.ThemeConfig
}

export default config
