import type { ReactNode } from 'react'
import Link from '@docusaurus/Link'
import Layout from '@theme/Layout'
import Heading from '@theme/Heading'
import styles from './index.module.css'

type Section = {
  title: string
  description: string
  to: string
}

const sections: Section[] = [
  {
    title: 'Inicio',
    description: 'Instalación, desarrollo, compilación y configuración del proyecto.',
    to: '/docs/inicio/instalacion'
  },
  {
    title: 'Arquitectura',
    description:
      'Procesos de Electron, capas del proceso principal, renderer, IPC y modelo de datos.',
    to: '/docs/arquitectura/vision-general'
  },
  {
    title: 'Funcionalidades',
    description: 'Licencia, PIN, almacén, punto de venta, ventas, presupuesto y ajustes.',
    to: '/docs/funcionalidades/panel-principal'
  },
  {
    title: 'Referencia',
    description: 'Esquema de base de datos, reglas de negocio, glosario y solución de problemas.',
    to: '/docs/referencia/esquema-bd'
  },
  {
    title: 'Manual de usuario',
    description:
      'Guía paso a paso para el cliente final: almacén, punto de venta, ventas, caja y ajustes.',
    to: '/docs/manual-usuario'
  }
]

export default function Home(): ReactNode {
  return (
    <Layout
      title="BizInvento"
      description="Documentación de BizInvento: inventario, POS, ventas y presupuesto de caja."
    >
      <header className={styles.hero}>
        <div className="container">
          <Heading as="h1" className={styles.title}>
            BizInvento
          </Heading>
          <p className={styles.subtitle}>
            Documentación de la aplicación de escritorio para inventario, punto de venta, ventas y
            presupuesto de caja.
          </p>
          <Link className="button button--primary button--lg" to="/docs/">
            Leer la documentación
          </Link>
        </div>
      </header>

      <main className="container margin-vert--lg">
        <div className="row">
          {sections.map((section) => (
            <div key={section.title} className="col col--6 margin-bottom--lg">
              <div className={`card ${styles.card}`}>
                <div className="card__body">
                  <Heading as="h2">{section.title}</Heading>
                  <p>{section.description}</p>
                  <Link className="button button--secondary button--sm" to={section.to}>
                    Ver sección
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </Layout>
  )
}
