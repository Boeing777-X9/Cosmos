'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import Navbar from '../../components/Navbar'
import SplineBackground from '../../components/SplineBackground'
import {
  allPastEvents,
  FILTER_TAGS,
  TAG_ICONS,
  type EventItem,
  type EventTag,
} from '../../data/events'
import styles from './events.module.css'

const containerVariants =
{
  hidden: { opacity: 0 },
  visible:
  {
    opacity: 1,
    transition: { staggerChildren: 0.04, delayChildren: 0.08 },
  },
}

const cardVariants =
{
  hidden: { opacity: 0, y: 18, scale: 0.98 },
  visible:
  {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.3 },
  },
}

const TAG_BADGE_CLASS: Record<EventTag, string> =
{
  STARGAZING: styles.tagStargazing,
  COMPETITION: styles.tagCompetition,
  SCREENING: styles.tagScreening,
  KEYNOTE: styles.tagKeynote,
}

const TAG_BG_CLASS: Record<EventTag, string> =
{
  STARGAZING: styles.tagBgStargazing,
  COMPETITION: styles.tagBgCompetition,
  SCREENING: styles.tagBgScreening,
  KEYNOTE: styles.tagBgKeynote,
}

function PosterSpace({ src, alt, tag, venue }: { src: string; alt: string; tag: EventTag; venue: string })
{
  const [imgSrc, setImgSrc] = useState(src)
  const [error, setError] = useState(false)

  const handleImageError = () =>
  {
    if (imgSrc.endsWith('.jpg'))
    {
      setImgSrc(imgSrc.replace('.jpg', '.jpeg'))
    }
    else if (imgSrc.endsWith('.png'))
    {
      setImgSrc(imgSrc.replace('.png', '.jpeg'))
    }
    else
    {
      setError(true)
    }
  }

  return (
    <div className={styles.posterSpace}>
      <span className={`${styles.tagBadge} ${TAG_BADGE_CLASS[tag]}`}>
        {tag}
      </span>
      {error || !imgSrc ? (
        <div className={`${styles.posterPlaceholder} ${TAG_BG_CLASS[tag]}`}>
          <span className={styles.placeholderIcon}>{TAG_ICONS[tag]}</span>
          <span className={styles.placeholderText}>📍 {venue}</span>
        </div>
      ) : (
        <Image
          src={imgSrc}
          alt={alt}
          fill
          sizes="(max-width: 639px) 92vw, (max-width: 1080px) 46vw, 380px"
          className={styles.posterImg}
          onError={handleImageError}
        />
      )}
    </div>
  )
}

export default function Events()
{
  const [activeFilter, setActiveFilter] = useState<string>('ALL')
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null)
  const [modalImgError, setModalImgError] = useState(false)

  useEffect(() =>
  {
    setModalImgError(false)
    if (!selectedEvent) return

    const onKeyDown = (e: KeyboardEvent) =>
    {
      if (e.key === 'Escape')
      {
        setSelectedEvent(null)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () =>
    {
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selectedEvent])

  const filteredEvents = activeFilter === 'ALL'
    ? allPastEvents
    : allPastEvents.filter((evt) => evt.tag === activeFilter)

  return (
    <>
      <div className="top-scroll-fade">
        <SplineBackground
          src="https://my.spline.design/thebluemarble-3BkvTwYV0pmMUmjMet2lcF95/"
          title="The Blue Marble - Events"
          variant="subpage"
        />

        <Navbar />

        <main className={`page-shell ${styles.content}`}>
          <div className="page-header">
            <motion.h1
              className="page-title"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
            >
              EVENTS ARCHIVE
            </motion.h1>

            <motion.p
              className="page-subtitle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.12 }}
            >
              Explore past chapters and cosmic voyages
            </motion.p>
          </div>

          <motion.div
            className={styles.filterBar}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18 }}
          >
            {FILTER_TAGS.map((tag) => (
              <button
                key={tag}
                type="button"
                className={`${styles.filterBtn}${activeFilter === tag ? ` ${styles.filterBtnActive}` : ''}`}
                onClick={() => setActiveFilter(tag)}
              >
                {tag}
              </button>
            ))}
          </motion.div>

          <motion.div
            className={styles.eventsGrid}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            key={activeFilter}
          >
            <AnimatePresence mode="popLayout">
              {filteredEvents.map((evt) => (
                <motion.div
                  key={evt.title + evt.date}
                  className={`glass-panel ${styles.eventCard}`}
                  variants={cardVariants}
                  layout
                  onClick={() => setSelectedEvent(evt)}
                >
                  <PosterSpace src={evt.poster} alt={evt.title} tag={evt.tag} venue={evt.venue} />

                  <div className={styles.cardBody}>
                    <div className={styles.metaRow}>
                      <span className={styles.eventDate}>{evt.date}</span>
                    </div>

                    <h2 className={styles.eventTitle}>{evt.title}</h2>
                    <p className={styles.eventSubtitle}>{evt.subtitle}</p>

                    <div className={styles.cardFooter}>
                      <span className={styles.eventVenue}>📍 {evt.venue}</span>
                      <button type="button" className={styles.knowMoreBtn}>
                        KNOW MORE <span aria-hidden="true">→</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </main>
      </div>

      <AnimatePresence>
        {selectedEvent && (
          <motion.div
            className={styles.modalOverlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedEvent(null)}
          >
            <motion.div
              className={styles.modalCard}
              initial={{ scale: 0.94, opacity: 0, y: 12 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 12 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className={styles.modalClose}
                aria-label="Close event details"
                onClick={() => setSelectedEvent(null)}
              >
                ✕
              </button>

              {selectedEvent.poster && !modalImgError && (
                <div className={styles.modalPosterWrap}>
                  <Image
                    src={selectedEvent.poster}
                    alt={selectedEvent.title}
                    fill
                    sizes="(max-width: 639px) 92vw, 580px"
                    className={styles.modalPosterImg}
                    onError={() => setModalImgError(true)}
                  />
                </div>
              )}

              <span className={`${styles.tagBadge} ${styles.modalTagInline} ${TAG_BADGE_CLASS[selectedEvent.tag]}`}>
                {selectedEvent.tag}
              </span>

              <h2 className={styles.modalTitle}>{selectedEvent.title}</h2>
              <div className={styles.modalSubtitle}>{selectedEvent.subtitle}</div>

              <div className={styles.modalMetaGrid}>
                <div className={styles.modalMetaItem}>
                  <strong>Date</strong>
                  📅 {selectedEvent.date}
                </div>
                <div className={styles.modalMetaItem}>
                  <strong>Time</strong>
                  🕒 {selectedEvent.time}
                </div>
                <div className={styles.modalMetaItem}>
                  <strong>Venue</strong>
                  📍 {selectedEvent.venue}
                </div>
              </div>

              <p className={styles.modalDesc}>{selectedEvent.desc}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
