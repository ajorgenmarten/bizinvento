import React from 'react';
import ComponentCreator from '@docusaurus/ComponentCreator';

export default [
  {
    path: '/__docusaurus/debug',
    component: ComponentCreator('/__docusaurus/debug', '5ff'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/config',
    component: ComponentCreator('/__docusaurus/debug/config', '5ba'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/content',
    component: ComponentCreator('/__docusaurus/debug/content', 'a2b'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/globalData',
    component: ComponentCreator('/__docusaurus/debug/globalData', 'c3c'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/metadata',
    component: ComponentCreator('/__docusaurus/debug/metadata', '156'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/registry',
    component: ComponentCreator('/__docusaurus/debug/registry', '88c'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/routes',
    component: ComponentCreator('/__docusaurus/debug/routes', '000'),
    exact: true
  },
  {
    path: '/docs',
    component: ComponentCreator('/docs', '6ef'),
    routes: [
      {
        path: '/docs',
        component: ComponentCreator('/docs', '534'),
        routes: [
          {
            path: '/docs',
            component: ComponentCreator('/docs', 'efd'),
            routes: [
              {
                path: '/docs/',
                component: ComponentCreator('/docs/', 'e3e'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/docs/arquitectura/ipc-api',
                component: ComponentCreator('/docs/arquitectura/ipc-api', 'fe5'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/docs/arquitectura/modelo-de-datos',
                component: ComponentCreator('/docs/arquitectura/modelo-de-datos', '152'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/docs/arquitectura/proceso-principal',
                component: ComponentCreator('/docs/arquitectura/proceso-principal', '2d2'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/docs/arquitectura/renderer',
                component: ComponentCreator('/docs/arquitectura/renderer', 'c04'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/docs/arquitectura/vision-general',
                component: ComponentCreator('/docs/arquitectura/vision-general', '6f4'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/docs/funcionalidades/activacion-licencia',
                component: ComponentCreator('/docs/funcionalidades/activacion-licencia', 'c30'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/docs/funcionalidades/ajustes',
                component: ComponentCreator('/docs/funcionalidades/ajustes', 'f9d'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/docs/funcionalidades/almacen',
                component: ComponentCreator('/docs/funcionalidades/almacen', '432'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/docs/funcionalidades/panel-principal',
                component: ComponentCreator('/docs/funcionalidades/panel-principal', 'daf'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/docs/funcionalidades/presupuesto',
                component: ComponentCreator('/docs/funcionalidades/presupuesto', 'a66'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/docs/funcionalidades/punto-de-venta',
                component: ComponentCreator('/docs/funcionalidades/punto-de-venta', '06f'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/docs/funcionalidades/seguridad-pin',
                component: ComponentCreator('/docs/funcionalidades/seguridad-pin', '440'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/docs/funcionalidades/ventas',
                component: ComponentCreator('/docs/funcionalidades/ventas', 'ca7'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/docs/inicio/compilacion',
                component: ComponentCreator('/docs/inicio/compilacion', 'e2a'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/docs/inicio/configuracion',
                component: ComponentCreator('/docs/inicio/configuracion', '24f'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/docs/inicio/desarrollo',
                component: ComponentCreator('/docs/inicio/desarrollo', '440'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/docs/inicio/instalacion',
                component: ComponentCreator('/docs/inicio/instalacion', '801'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/docs/referencia/esquema-bd',
                component: ComponentCreator('/docs/referencia/esquema-bd', 'a40'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/docs/referencia/glosario',
                component: ComponentCreator('/docs/referencia/glosario', 'c60'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/docs/referencia/reglas-de-negocio',
                component: ComponentCreator('/docs/referencia/reglas-de-negocio', '016'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/docs/referencia/roadmap',
                component: ComponentCreator('/docs/referencia/roadmap', '7ee'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/docs/referencia/solucion-de-problemas',
                component: ComponentCreator('/docs/referencia/solucion-de-problemas', 'ab4'),
                exact: true,
                sidebar: "docs"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    path: '/',
    component: ComponentCreator('/', 'e5f'),
    exact: true
  },
  {
    path: '*',
    component: ComponentCreator('*'),
  },
];
