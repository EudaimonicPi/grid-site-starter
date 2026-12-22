'use client'

import { useState } from 'react'
import { siteConfig } from '@/data/site.config'
import styles from './page.module.css'

const themeStyle = (template) => ({
  '--page-background': template.background,
  '--header-background': template.headerBackground,
  '--header-text': template.headerText,
  '--grid-line': template.gridLine,
  '--cell-background': template.cellBackground,
  '--center-background': template.centerBackground,
  '--center-text': template.centerText,
  '--accent': template.accent,
  '--site-font': template.fontFamily,
  '--columns': template.columns,
  '--rows': template.rows,
  '--grid-ratio': template.aspectRatio,
})

export default function HomePage() {
  const [activeCell, setActiveCell] = useState(null)
  const theme = themeStyle(siteConfig.template)

  return (
    <main className={styles.site} style={theme}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>A PERSONAL GRID SITE</p>
        <h1>{siteConfig.title}</h1>
        <p className={styles.subtitle}>{siteConfig.subtitle}</p>
      </header>

      <section className={styles.gridWrap} aria-label={`${siteConfig.title} site sections`}>
        <div className={styles.grid}>
          {siteConfig.cells.map((cell) => (
            <button
              key={cell.id}
              className={`${styles.cell} ${cell.id === 'CC' ? styles.centerCell : ''}`}
              style={{ '--tile-color': cell.color || 'var(--cell-background)' }}
              onClick={() => setActiveCell(cell)}
              aria-label={`Open ${cell.title}`}
            >
              <span className={styles.cellId}>{cell.id}</span>
              <span className={styles.cellTitle}>{cell.title}</span>
              {cell.image && <img className={styles.cellImage} src={cell.image} alt="" />}
              <span className={styles.openHint}>Explore <span aria-hidden="true">↗</span></span>
            </button>
          ))}
        </div>
        <p className={styles.helper}>Choose a square to explore</p>
      </section>

      {activeCell && (
        <div className={styles.backdrop} onMouseDown={(event) => {
          if (event.target === event.currentTarget) setActiveCell(null)
        }}>
          <section className={styles.dialog} role="dialog" aria-modal="true" aria-labelledby="dialog-title">
            <button className={styles.close} onClick={() => setActiveCell(null)} aria-label="Close">×</button>
            <p className={styles.eyebrow}>{activeCell.id} · SITE SECTION</p>
            <h2 id="dialog-title">{activeCell.title}</h2>
            <p className={styles.description}>{activeCell.description}</p>
            {activeCell.links?.length > 0 && (
              <ul className={styles.links}>
                {activeCell.links.map((link) => (
                  <li key={`${link.label}-${link.href}`}>
                    <a href={link.href} target={link.href.startsWith('mailto:') ? undefined : '_blank'} rel="noreferrer">
                      {link.label}<span aria-hidden="true"> ↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      )}
    </main>
  )
}
