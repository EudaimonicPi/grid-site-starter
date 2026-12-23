'use client'

import { useEffect, useState } from 'react'
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome'
import EditIcon from '@mui/icons-material/Edit'
import LightbulbIcon from '@mui/icons-material/Lightbulb'
import MailIcon from '@mui/icons-material/Mail'
import MenuBookIcon from '@mui/icons-material/MenuBook'
import PaletteIcon from '@mui/icons-material/Palette'
import PersonIcon from '@mui/icons-material/Person'
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch'
import SpaIcon from '@mui/icons-material/Spa'
import WavingHandIcon from '@mui/icons-material/WavingHand'
import { FaUserAstronaut } from 'react-icons/fa'
import { RoughPanel, SketchIcon } from './RoughDoodle'
import { siteConfig } from '@/data/site.config'
import styles from './page.module.css'
import pickerStyles from './styles/style-picker.module.css'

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

const CLASSIC_GRID_TEMPLATE = {
  background: '#0072c6',
  headerBackground: '#1eb53a',
  headerText: '#ffffff',
  gridLine: '#0072c6',
  cellBackground: '#ffffff',
  centerBackground: '#1eb53a',
  centerText: '#fffdf8',
  accent: '#1eb53a',
  fontFamily: siteConfig.template.fontFamily,
  columns: 3,
  rows: 3,
  aspectRatio: '3 / 2',
}

const SPACED_OUT_TEMPLATE = {
  ...CLASSIC_GRID_TEMPLATE,
  background: '#030407',
  headerBackground: '#090b12',
  headerText: '#f4f6ff',
  gridLine: '#090b12',
  cellBackground: '#263750',
  centerBackground: '#ffc94a',
  centerText: '#281b08',
  accent: '#ffc94a',
}

const SIMPLE_TEMPLATE = {
  ...CLASSIC_GRID_TEMPLATE,
  background: '#090b09',
  headerBackground: siteConfig.template.headerBackground,
  headerText: siteConfig.template.headerText,
  gridLine: '#080a08',
  cellBackground: '#fffdf8',
  centerBackground: '#315d48',
  centerText: '#fffdf8',
  accent: siteConfig.template.accent,
}

const CARD_DECK_TEMPLATE = {
  ...siteConfig.template,
  background: '#edf3f8',
  headerBackground: '#173a5e',
  headerText: '#f8fbff',
  gridLine: '#c9d8e6',
  centerBackground: '#000000',
  centerText: '#ffffff',
  accent: '#4f7fa8',
}

const ON_A_MAT_CELL_COLORS = {
  NW: '#69458f',
  NC: '#a83f4b',
  NE: '#986000',
  CW: '#315f9a',
  CC: '#000000',
  CE: '#8c5b16',
  SW: '#087a80',
  SC: '#577d21',
  SE: '#47733e',
}

const SPACED_OUT_CELL_COLORS = {
  NW: '#737985',
  NC: '#8e5a26',
  NE: '#1d5c91',
  CW: '#9b382f',
  CC: '#ffc94a',
  CE: '#9a5b2e',
  SW: '#80652f',
  SC: '#176d7d',
  SE: '#263f8f',
}

const COMIC_TEMPLATE = {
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

const COMIC_2_TEMPLATE = {
  ...COMIC_TEMPLATE,
  background: '#090909',
  headerBackground: '#090909',
  headerText: '#ffffff',
  gridLine: '#090909',
  cellBackground: '#ffffff',
  centerBackground: '#111111',
  centerText: '#ffffff',
  accent: '#111111',
  fontFamily: 'var(--font-shantell), "Comic Sans MS", cursive',
}

const COMIC_CELL_COLORS = {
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

const PERIODIC_TABLE_TEMPLATE = {
  ...siteConfig.template,
  background: '#f3f5f2',
  headerBackground: '#f3f5f2',
  headerText: '#152d2b',
  gridLine: '#f3f5f2',
  cellBackground: '#d9eee5',
  centerBackground: '#183f3a',
  centerText: '#f6fbf8',
  accent: '#e2a45c',
  fontFamily: 'Arial, Helvetica, sans-serif',
}

const GULLAH_GEECHEE_TEMPLATE = {
  ...siteConfig.template,
  background: '#f2ead8',
  headerBackground: '#173a4b',
  headerText: '#fff8e9',
  gridLine: '#173a4b',
  cellBackground: '#d8c49b',
  centerBackground: '#315b43',
  centerText: '#fff8e9',
  accent: '#c99545',
  fontFamily: 'Georgia, "Times New Roman", serif',
}

const LAWYER_TEMPLATE = {
  ...siteConfig.template,
  background: '#000000',
  headerBackground: '#000000',
  headerText: '#ffffff',
  gridLine: '#006600',
  cellBackground: '#ffffff',
  centerBackground: '#bb0000',
  centerText: '#ffffff',
  accent: '#006600',
  fontFamily: '"Avenir Next", "Trebuchet MS", "Segoe UI", sans-serif',
}

const PERIODIC_TABLE_CELL_COLORS = {
  NW: '#b8d98b',
  NC: '#f2b4c3',
  NE: '#f4c1ce',
  CW: '#ef7777',
  CC: '#3c8270',
  CE: '#f2d474',
  SW: '#88c6e8',
  SC: '#b5d9e9',
  SE: '#d7c2e8',
}

const GULLAH_GEECHEE_CELL_COLORS = {
  NW: '#42634d',
  NC: '#d8c49b',
  NE: '#a9443b',
  CW: '#58758a',
  CC: '#315b43',
  CE: '#c99545',
  SW: '#a9443b',
  SC: '#59734c',
  SE: '#49677c',
}

const LAWYER_CELL_COLORS = {
  NW: '#006600',
  NC: '#ffffff',
  NE: '#000000',
  CW: '#ffffff',
  CC: '#bb0000',
  CE: '#000000',
  SW: '#006600',
  SC: '#ffffff',
  SE: '#bb0000',
}

const SAMPLE_CELL_ICONS = {
  NW: WavingHandIcon,
  NC: MenuBookIcon,
  NE: EditIcon,
  CW: LightbulbIcon,
  CC: PersonIcon,
  CE: LightbulbIcon,
  SW: PaletteIcon,
  SC: RocketLaunchIcon,
  SE: MailIcon,
}

const CARDINAL_LABELS = {
  NW: 'NW',
  NC: 'N',
  NE: 'NE',
  CW: 'W',
  CC: ' ',
  CE: 'E',
  SW: 'SW',
  SC: 'S',
  SE: 'SE',
}

const getCellColor = (cell, style, template) => {
  if (style === 'gullah-geechee') {
    return GULLAH_GEECHEE_CELL_COLORS[cell.id] || GULLAH_GEECHEE_CELL_COLORS.NW
  }

  if (style === 'lawyer') {
    return LAWYER_CELL_COLORS[cell.id] || LAWYER_CELL_COLORS.NW
  }

  if (style === 'periodic-table') {
    return PERIODIC_TABLE_CELL_COLORS[cell.id] || PERIODIC_TABLE_CELL_COLORS.NW
  }

  if (style === 'classic-grid' || style === 'spaced-out' || style === 'simple') {
    if (style === 'spaced-out') {
      return SPACED_OUT_CELL_COLORS[cell.id] || SPACED_OUT_CELL_COLORS.NW
    }

    return cell.id === 'CC' ? template.centerBackground : template.cellBackground
  }

  if (style === 'card-deck' && cell.id === 'CC') {
    return template.centerBackground
  }

  if (style === 'comic') {
    return COMIC_CELL_COLORS[cell.id] || COMIC_CELL_COLORS.NW
  }

  if (style === 'comic-2') {
    return '#ffffff'
  }

  if (style === 'on-a-mat') {
    return ON_A_MAT_CELL_COLORS[cell.id] || ON_A_MAT_CELL_COLORS.NW
  }

  return cell.color || 'var(--cell-background)'
}

const getSampleIcon = (cell) => SAMPLE_CELL_ICONS[cell.id] || AutoAwesomeIcon
const SampleIcon = ({ cell, style }) => {
  if (style === 'comic-2') {
    return <SketchIcon cellId={cell.id} dark={cell.id === 'CC'} className={styles.roughDoodle} />
  }

  if (cell.id === 'CC' && style === 'spaced-out') {
    return <FaUserAstronaut />
  }

  const Icon = getSampleIcon(cell)
  return <Icon fontSize="inherit" />
}

const styleChoices = [
  {
    id: 'simple',
    title: 'Simple',
    description: 'A clean, minimal layout with a charcoal backdrop and forest-green center.',
  },
  {
    id: 'on-a-mat',
    title: 'On a Mat',
    description: 'Colorful rounded tiles sit on a deep-blue mat beneath a bold header.',
  },
  {
    id: 'card-deck',
    title: 'Card Deck',
    description: 'A layered, tactile layout where sections open into browsable cards.',
  },
  {
    id: 'classic-grid',
    title: 'Classic Grid',
    description: 'A bold, structured layout with clear boundaries and a standout center tile.',
  },
  {
    id: 'comic',
    title: 'Comic',
    description: 'A black canvas, pastel tile frames, hand-drawn headings, and presentation cards.',
  },
  {
    id: 'comic-2',
    title: 'Comic 2',
    description: 'A monochrome sketchnote look with inked panels and a doodled center illustration.',
  },
  {
    id: 'periodic-table',
    title: 'Periodic Table',
    description: 'A bright, scientific grid of element-like tiles, atomic numbers, and color-coded families.',
  },
  {
    id: 'gullah-geechee',
    group: 'custom',
    title: 'Gullah Geechee',
    description: 'A Pan-African palette with Lowcountry marsh greens, indigo tones, and sweetgrass-inspired woven details.',
  },
  {
    id: 'lawyer',
    group: 'custom',
    title: 'Lawyer',
    description: 'An editorial legal-office look using the Kenyan flag colors: green, black, red, and white.',
  },
  {
    id: 'spaced-out',
    title: 'Spaced Out',
    description: 'A playful orbital layout, with circular sections arranged around a central sun.',
  },
]

const customStyleChoices = styleChoices.filter((choice) => choice.group === 'custom')
const builtInStyleChoices = styleChoices.filter((choice) => choice.group !== 'custom')

export default function HomePage() {
  const [activeCell, setActiveCell] = useState(null)
  const [activeCardIndex, setActiveCardIndex] = useState(0)
  const [selectedStyle, setSelectedStyle] = useState(null)

  const openCell = (cell) => {
    setActiveCell(cell)
    setActiveCardIndex(0)
  }

  useEffect(() => {
    const cardCount = activeCell?.cards?.length || 0
    if (cardCount < 2) return

    const handleCardArrowKeys = (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return
      if (event.target instanceof HTMLElement && event.target.isContentEditable) return
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(event.target?.tagName)) return

      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        setActiveCardIndex((index) => (index + cardCount - 1) % cardCount)
      } else if (event.key === 'ArrowRight') {
        event.preventDefault()
        setActiveCardIndex((index) => (index + 1) % cardCount)
      }
    }

    window.addEventListener('keydown', handleCardArrowKeys)
    return () => window.removeEventListener('keydown', handleCardArrowKeys)
  }, [activeCell])

  if (!selectedStyle) {
    return (
      <main className={pickerStyles.stylePicker}>
        <p className={`${styles.eyebrow} ${pickerStyles.pickerEyebrow}`}>A Personal Grid Site</p>
        <h1>Choose your starting style</h1>
        <p className={pickerStyles.pickerIntro}>Pick a look for {siteConfig.title}. You can change it any time.</p>
        <section className={pickerStyles.choiceGroup} aria-labelledby="built-in-styles-heading">
          <h2 id="built-in-styles-heading" className={pickerStyles.groupHeading}>Styles</h2>
          <div className={pickerStyles.styleChoices}>
            {builtInStyleChoices.map((choice) => (
            <button
              key={choice.id}
              className={pickerStyles.styleChoice}
              onClick={() => setSelectedStyle(choice.id)}
              aria-label={`Use ${choice.title} style`}
            >
              <span className={`${pickerStyles.stylePreview} ${choice.id === 'card-deck'
                ? pickerStyles.cardDeckPreview
                : choice.id === 'on-a-mat'
                  ? pickerStyles.onAMatPreview
                  : choice.id === 'classic-grid'
                    ? pickerStyles.classicGridPreview
                    : choice.id === 'spaced-out'
                      ? pickerStyles.spacedOutPreview
                      : choice.id === 'simple'
                        ? pickerStyles.simplePreview
                        : choice.id === 'periodic-table'
                          ? pickerStyles.periodicTablePreview
                        : choice.id === 'gullah-geechee'
                          ? pickerStyles.gullahGeecheePreview
                        : choice.id === 'comic-2'
                          ? pickerStyles.comic2Preview
                        : pickerStyles.comicPreview}`} aria-hidden="true">
                {Array.from({ length: 9 }, (_, index) => <span key={index} />)}
              </span>
              <span className={pickerStyles.choiceTitle}>{choice.title}<span aria-hidden="true"> ↗</span></span>
              <span className={pickerStyles.choiceDescription}>{choice.description}</span>
            </button>
            ))}
          </div>
        </section>
        <section className={pickerStyles.choiceGroup} aria-labelledby="custom-styles-heading">
          <h2 id="custom-styles-heading" className={pickerStyles.groupHeading}>Custom</h2>
          <div className={pickerStyles.styleChoices}>
            {customStyleChoices.map((choice) => (
              <button
                key={choice.id}
                className={pickerStyles.styleChoice}
                onClick={() => setSelectedStyle(choice.id)}
                aria-label={`Use ${choice.title} style`}
              >
                <span className={`${pickerStyles.stylePreview} ${choice.id === 'gullah-geechee'
                  ? pickerStyles.gullahGeecheePreview
                  : pickerStyles.lawyerPreview}`} aria-hidden="true">
                  {Array.from({ length: 9 }, (_, index) => <span key={index} />)}
                </span>
                <span className={pickerStyles.choiceTitle}>{choice.title}<span aria-hidden="true"> ↗</span></span>
                <span className={pickerStyles.choiceDescription}>{choice.description}</span>
              </button>
            ))}
          </div>
        </section>
      </main>
    )
  }

  const template = selectedStyle === 'simple'
    ? { ...siteConfig.template, ...SIMPLE_TEMPLATE }
    : selectedStyle === 'card-deck'
    ? CARD_DECK_TEMPLATE
    : selectedStyle === 'on-a-mat'
      ? CARD_DECK_TEMPLATE
    : selectedStyle === 'spaced-out'
    ? { ...siteConfig.template, ...SPACED_OUT_TEMPLATE }
    : selectedStyle === 'classic-grid'
    ? { ...siteConfig.template, ...CLASSIC_GRID_TEMPLATE }
    : selectedStyle === 'periodic-table'
      ? PERIODIC_TABLE_TEMPLATE
    : selectedStyle === 'gullah-geechee'
      ? GULLAH_GEECHEE_TEMPLATE
    : selectedStyle === 'lawyer'
      ? LAWYER_TEMPLATE
    : selectedStyle === 'comic'
      ? { ...siteConfig.template, ...COMIC_TEMPLATE }
      : selectedStyle === 'comic-2'
        ? COMIC_2_TEMPLATE
      : { ...siteConfig.template, centerBackground: COMIC_CELL_COLORS.CC, centerText: '#ffffff' }
  const theme = themeStyle(template)
  const modalCards = activeCell?.cards?.length ? activeCell.cards : activeCell ? [activeCell] : []
  const isStackedDeck = ['card-deck', 'spaced-out'].includes(selectedStyle) && modalCards.length > 1

  return (
    <main className={styles.site} data-style={selectedStyle} style={theme}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>A Personal Grid Site</p>
        <h1 className={styles.titleWithIcon}>
          {siteConfig.title}
          {selectedStyle === 'card-deck' ? (
            <span className={`${styles.cellCardStack} ${styles.titleCardStack}`} aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          ) : (
            <img className={styles.titleFragman} src="/white_new_fragman.png" alt="" aria-hidden="true" />
          )}
        </h1>
        <p className={styles.subtitle}>{siteConfig.subtitle}</p>
        <div className={styles.styleSwitcher} aria-label="Choose a visual style">
          <span>STYLE</span>
          {builtInStyleChoices.map((choice) => (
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
          <span className={styles.customStyleLabel}>CUSTOM</span>
          {customStyleChoices.map((choice) => (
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
                {siteConfig.cells.map((cell) => {
            const hasCardStack = selectedStyle === 'card-deck' && cell.cards?.length > 1

            return (
              <div
                key={cell.id}
                className={`${styles.cellFrame} ${hasCardStack ? styles.stackedCellFrame : ''}`}
                style={{ '--tile-color': getCellColor(cell, selectedStyle, template) }}
              >
                {hasCardStack && cell.cards.slice(1).map((card, index) => {
                  const depth = cell.cards.length - index - 1

                  return (
                    <span
                      key={`${card.cardTitle || card.title || cell.id}-stack-${index}`}
                      className={styles.cellUnderCard}
                      style={{ '--stack-depth': depth, zIndex: 0 }}
                      aria-hidden="true"
                    />
                  )
                })}
                <button
                  className={`${styles.cell} ${cell.id === 'CC' ? styles.centerCell : ''}`}
                  data-cell-id={cell.id}
                  onClick={() => openCell(cell)}
                  aria-label={`Open ${cell.title}${cell.cards?.length > 1 ? `, ${cell.cards.length} cards` : ''}`}
                >
                  {selectedStyle === 'comic-2' && (
                    <RoughPanel dark={cell.id === 'CC'} seed={cell.id.charCodeAt(0) + cell.id.charCodeAt(1)} className={styles.roughPanel} />
                  )}
                  <span className={styles.cellId}>{CARDINAL_LABELS[cell.id] || cell.id}</span>
                  {selectedStyle === 'periodic-table' && (
                    <span className={styles.elementSymbol} aria-hidden="true">
                      {cell.title.trim().split(/\s+/).map((word) => word[0]).join('').slice(0, 2).toUpperCase()}
                    </span>
                  )}
                  <span className={styles.cellTitle}>{cell.title}</span>
                  {selectedStyle !== 'periodic-table' && cell.image ? (
                    <img className={styles.cellImage} src={cell.image} alt="" />
                  ) : selectedStyle !== 'periodic-table' ? (
                    <span className={styles.sampleArt} aria-hidden="true"><SampleIcon cell={cell} style={selectedStyle} /></span>
                  ) : null}
                  <span className={styles.openHint}>Explore <span aria-hidden="true">↗</span></span>
                </button>
              </div>
            )
          })}
        </div>
        <p className={styles.helper}>
          {selectedStyle === 'spaced-out' ? 'Choose a planet to explore' : selectedStyle === 'periodic-table' ? 'Choose an element to explore' : 'Choose a cell to explore'}
        </p>
      </section>

      {activeCell && (
        <div className={`${styles.backdrop} ${['comic', 'comic-2'].includes(selectedStyle) ? styles.roxaneBackdrop : ''}`} onMouseDown={(event) => {
          if (event.target === event.currentTarget) setActiveCell(null)
        }}>
          <section className={`${styles.dialog} ${['comic', 'comic-2'].includes(selectedStyle) ? styles.roxaneDialog : ''}`} role="dialog" aria-modal="true" aria-labelledby="dialog-title">
            <button className={styles.close} onClick={() => setActiveCell(null)} aria-label="Close">×</button>
            <h2 id="dialog-title">{activeCell.title}</h2>
            <div className={`${styles.cardDeck} ${isStackedDeck ? styles.stackedDeck : ''}`}>
              {modalCards.map((card, index) => {
                const isActive = index === activeCardIndex
                const stackDepth = isActive ? 0 : Math.abs(index - activeCardIndex)
                const cardData = { ...activeCell, ...card }
                const cardSuit = CARDINAL_LABELS[activeCell.id]?.trim() || activeCell.id

                return (
                  <article
                    key={`${cardData.cardTitle || cardData.title || activeCell.id}-${index}`}
                    className={`${styles.sampleCard} ${['comic', 'comic-2'].includes(selectedStyle) ? styles.roxaneCard : selectedStyle === 'classic-grid' ? styles.ogCard : selectedStyle === 'spaced-out' ? styles.spaceCard : styles.givingCard} ${selectedStyle === 'card-deck' && activeCell.id === 'CC' ? styles.centerCard : ''} ${isActive ? styles.activeSampleCard : styles.stackedSampleCard}`}
                    style={{
                      '--card-color': ['simple', 'classic-grid'].includes(selectedStyle)
                        ? template.centerBackground
                        : getCellColor(activeCell, selectedStyle, template),
                      '--stack-depth': stackDepth,
                      zIndex: isActive ? modalCards.length + 1 : index + 1,
                      transform: isStackedDeck && !isActive
                        ? `translate(${stackDepth * 10}px, ${stackDepth * 10}px) rotate(${stackDepth * 1.25}deg)`
                        : undefined,
                    }}
                    aria-hidden={!isActive}
                  >
                    {isActive && (
                      <>
                        {selectedStyle === 'card-deck' && (
                          <>
                            <span className={`${styles.cardCorner} ${styles.cardCornerTop}`}>{cardSuit}</span>
                            <span className={`${styles.cardCorner} ${styles.cardCornerBottom}`} aria-hidden="true">{cardSuit}</span>
                          </>
                        )}
                        <div className={styles.sampleCardVisual}>
                          {cardData.image
                            ? <img src={cardData.image} alt="" />
                            : <span className={styles.sampleCardArtwork} aria-hidden="true"><SampleIcon cell={activeCell} style={selectedStyle} /></span>}
                        </div>
                        <div className={styles.sampleCardContent}>
                          <h3>{cardData.cardTitle || (activeCell.id === 'SE' ? 'Contact Me' : 'Explore this section')}</h3>
                          <p className={styles.description}>{cardData.description}</p>
                          {cardData.links?.length > 0 && (
                            <ul className={styles.links}>
                              {cardData.links.map((link) => (
                                <li key={`${link.label}-${link.href}`}>
                                  <a href={link.href} target={link.href.startsWith('mailto:') ? undefined : '_blank'} rel="noreferrer">
                                    {link.label}<span aria-hidden="true"> ↗</span>
                                  </a>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </>
                    )}
                  </article>
                )
              })}
            </div>
            {modalCards.length > 1 && (
              <nav className={styles.cardNavigation} aria-label="Modal cards">
                <button type="button" onClick={() => setActiveCardIndex((activeCardIndex + modalCards.length - 1) % modalCards.length)} aria-label="Previous card">‹</button>
                <span>Card {activeCardIndex + 1} of {modalCards.length}</span>
                <button type="button" onClick={() => setActiveCardIndex((activeCardIndex + 1) % modalCards.length)} aria-label="Next card">›</button>
              </nav>
            )}
          </section>
        </div>
      )}
    </main>
  )
}
