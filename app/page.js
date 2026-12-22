'use client'

import { useState } from 'react'
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome'
import EditIcon from '@mui/icons-material/Edit'
import LightbulbIcon from '@mui/icons-material/Lightbulb'
import MailIcon from '@mui/icons-material/Mail'
import MenuBookIcon from '@mui/icons-material/MenuBook'
import PaletteIcon from '@mui/icons-material/Palette'
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch'
import SentimentSatisfiedIcon from '@mui/icons-material/SentimentSatisfied'
import SpaIcon from '@mui/icons-material/Spa'
import WavingHandIcon from '@mui/icons-material/WavingHand'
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

const OG_TEMPLATE = {
  background: '#090b09',
  headerBackground: siteConfig.template.headerBackground,
  headerText: siteConfig.template.headerText,
  gridLine: '#080a08',
  cellBackground: '#fffdf8',
  centerBackground: '#b9a1d8',
  centerText: '#17231f',
  accent: siteConfig.template.accent,
  fontFamily: siteConfig.template.fontFamily,
  columns: 3,
  rows: 3,
  aspectRatio: '3 / 2',
}

const OG_CLASSIC_TEMPLATE = {
  ...OG_TEMPLATE,
  centerBackground: '#315d48',
  centerText: '#fffdf8',
}

const ROXANE_TEMPLATE = {
  background: '#000000',
  headerBackground: siteConfig.template.headerBackground,
  headerText: siteConfig.template.headerText,
  gridLine: '#000000',
  cellBackground: '#ffffff',
  centerBackground: '#000000',
  centerText: '#ffffff',
  accent: siteConfig.template.accent,
  fontFamily: siteConfig.template.fontFamily,
  columns: 3,
  rows: 3,
  aspectRatio: '3 / 2',
}

const ROXANE_CELL_COLORS = {
  NW: '#b9a1d8',
  NC: '#ee9b9d',
  NE: '#ffd99c',
  CW: '#6fa0e8',
  CC: '#000000',
  CE: '#f6e0a0',
  SW: '#16a8af',
  SC: '#8ab944',
  SE: '#c7e7a6',
}

const SAMPLE_CELL_ICONS = {
  NW: WavingHandIcon,
  NC: MenuBookIcon,
  NE: EditIcon,
  CW: SpaIcon,
  CC: SentimentSatisfiedIcon,
  CE: LightbulbIcon,
  SW: PaletteIcon,
  SC: RocketLaunchIcon,
  SE: MailIcon,
}

const getSampleIcon = (cell) => SAMPLE_CELL_ICONS[cell.id] || AutoAwesomeIcon
const SampleIcon = ({ cell }) => {
  const Icon = getSampleIcon(cell)
  return <Icon fontSize="inherit" />
}

const styleChoices = [
  {
    id: 'giving-ai',
    title: 'Giving-AI',
    description: 'A warm, welcoming look with soft colors and rounded tiles.',
  },
  {
    id: 'giving-ai-classic',
    title: 'Giving-AI Classic',
    description: 'The original rounded, softly framed grid and warm header.',
  },
  {
    id: 'og',
    title: 'OG style',
    description: 'Crisp black framing, white tiles, and a hand-drawn feel.',
  },
  {
    id: 'og-classic',
    title: 'OG Classic',
    description: 'The earlier dark OG palette, with its green center tile.',
  },
  {
    id: 'roxane',
    title: 'Roxane Somda',
    description: 'The original black canvas, pastel tile frames, hand-drawn headings, and presentation cards.',
  },
]

export default function HomePage() {
  const [activeCell, setActiveCell] = useState(null)
  const [selectedStyle, setSelectedStyle] = useState(null)

  if (!selectedStyle) {
    return (
      <main className={styles.stylePicker}>
        <p className={styles.eyebrow}>A PERSONAL GRID SITE</p>
        <h1>Choose your starting style</h1>
        <p className={styles.pickerIntro}>Pick a look for {siteConfig.title}. You can change it any time.</p>
        <div className={styles.styleChoices}>
          {styleChoices.map((choice) => (
            <button
              key={choice.id}
              className={styles.styleChoice}
              onClick={() => setSelectedStyle(choice.id)}
              aria-label={`Use ${choice.title} style`}
            >
              <span className={`${styles.stylePreview} ${choice.id.startsWith('og') ? styles.ogPreview : choice.id === 'roxane' ? styles.roxanePreview : styles.givingPreview}`} aria-hidden="true">
                {Array.from({ length: 9 }, (_, index) => <span key={index} />)}
              </span>
              <span className={styles.choiceTitle}>{choice.title}<span aria-hidden="true"> ↗</span></span>
              <span className={styles.choiceDescription}>{choice.description}</span>
            </button>
          ))}
        </div>
      </main>
    )
  }

  const template = selectedStyle === 'og-classic'
    ? { ...siteConfig.template, ...OG_CLASSIC_TEMPLATE }
    : selectedStyle === 'og'
    ? { ...siteConfig.template, ...OG_TEMPLATE }
    : selectedStyle === 'roxane'
      ? { ...siteConfig.template, ...ROXANE_TEMPLATE }
      : { ...siteConfig.template, centerBackground: ROXANE_CELL_COLORS.CC, centerText: '#ffffff' }
  const theme = themeStyle(template)

  return (
    <main className={styles.site} data-style={selectedStyle} style={theme}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>A PERSONAL GRID SITE</p>
        <h1>{siteConfig.title}</h1>
        <p className={styles.subtitle}>{siteConfig.subtitle}</p>
        <div className={styles.styleSwitcher} aria-label="Choose a visual style">
          <span>STYLE</span>
          {styleChoices.map((choice) => (
            <button
              key={choice.id}
              type="button"
              className={selectedStyle === choice.id ? styles.activeStyle : ''}
              onClick={() => setSelectedStyle(choice.id)}
              aria-pressed={selectedStyle === choice.id}
            >
              {choice.title}
            </button>
          ))}
        </div>
      </header>

      <section className={styles.gridWrap} aria-label={`${siteConfig.title} site sections`}>
        <div className={styles.grid}>
          {siteConfig.cells.map((cell) => (
            <button
              key={cell.id}
              className={`${styles.cell} ${cell.id === 'CC' ? styles.centerCell : ''}`}
              style={{
                '--tile-color': selectedStyle === 'og' || selectedStyle === 'og-classic'
                  ? (cell.id === 'CC' ? template.centerBackground : template.cellBackground)
                  : selectedStyle === 'roxane'
                    ? (ROXANE_CELL_COLORS[cell.id] || ROXANE_CELL_COLORS.NW)
                    : (ROXANE_CELL_COLORS[cell.id] || cell.color || 'var(--cell-background)'),
              }}
              onClick={() => setActiveCell(cell)}
              aria-label={`Open ${cell.title}`}
            >
              <span className={styles.cellId}>{cell.id}</span>
              <span className={styles.cellTitle}>{cell.title}</span>
              {cell.image && <img className={styles.cellImage} src={cell.image} alt="" />}
              {!cell.image && <span className={styles.sampleArt} aria-hidden="true"><SampleIcon cell={cell} /></span>}
              <span className={styles.openHint}>Explore <span aria-hidden="true">↗</span></span>
            </button>
          ))}
        </div>
        <p className={styles.helper}>Choose a square to explore</p>
      </section>

      {activeCell && (
        <div className={`${styles.backdrop} ${selectedStyle === 'roxane' ? styles.roxaneBackdrop : ''}`} onMouseDown={(event) => {
          if (event.target === event.currentTarget) setActiveCell(null)
        }}>
          <section className={`${styles.dialog} ${selectedStyle === 'roxane' ? styles.roxaneDialog : ''}`} role="dialog" aria-modal="true" aria-labelledby="dialog-title">
            <button className={styles.close} onClick={() => setActiveCell(null)} aria-label="Close">×</button>
            <h2 id="dialog-title">{activeCell.title}</h2>
            <div
              className={`${styles.sampleCard} ${selectedStyle === 'roxane' ? styles.roxaneCard : selectedStyle.startsWith('og') ? styles.ogCard : styles.givingCard}`}
              style={{ '--card-color': selectedStyle === 'roxane' ? ROXANE_CELL_COLORS[activeCell.id] || '#c7e7a6' : activeCell.color || template.accent }}
            >
              <div className={styles.sampleCardVisual}>
                {activeCell.image
                  ? <img src={activeCell.image} alt="" />
                  : <span className={styles.sampleCardArtwork} aria-hidden="true"><SampleIcon cell={activeCell} /></span>}
              </div>
              <div className={styles.sampleCardContent}>
                <h3>{activeCell.cardTitle || (activeCell.id === 'SE' ? 'Contact Me' : 'Explore this section')}</h3>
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
              </div>
            </div>
          </section>
        </div>
      )}
    </main>
  )
}
