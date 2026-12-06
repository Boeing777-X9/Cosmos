'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Navbar from '../../components/Navbar'
import SplineBackground from '../../components/SplineBackground'
import { aboutActivities, aboutLeadership, aboutStats } from '../../data/about'
import styles from './about.module.css'

const bentoVariants =
{
  hidden: { opacity: 0 },
  visible:
  {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
}

const bentoItemVariants =
{
  hidden: { opacity: 0, y: 24, scale: 0.97 },
  visible:
  {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: 'spring' as const, stiffness: 120, damping: 20 },
  },
}

function SectionTitle({ children }: { children: React.ReactNode })
{
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      className={styles.sectionTitle}
      initial={{ opacity: 0, x: -24 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.45, ease: 'easeOut' }}
    >
      <span className={styles.glow} />
      {children}
    </motion.div>
  )
}

export default function About()
{
  return (
    <div className="top-scroll-fade">
      <SplineBackground
        src="https://my.spline.design/thebluemarble-3BkvTwYV0pmMUmjMet2lcF95/"
        title="The Blue Marble - About"
        variant="subpage"
      />

      <Navbar />

      <main className={`page-shell ${styles.content}`}>
        <div className="page-header">
          <motion.h1
            className="page-title"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            About
          </motion.h1>
          <motion.p
            className="page-subtitle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            Discover Cosmos
          </motion.p>
        </div>

        <motion.div
          className={`glass-panel ${styles.aboutCard}`}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
        >
          <h2>
            COSMOS — <span>The Science Club</span>
          </h2>
          <p>
            Operating under the Department of Physics at Manipal University Jaipur, COSMOS unites students driven by curiosity in science, astronomy, technology, and innovation. The club serves as a launchpad for scientific exploration, hands-on learning, and community impact.
          </p>
          <p>
            With a growing membership and consistent year-round programming, COSMOS has established itself as one of the most active and visible student organizations on campus.
          </p>
          <div className={styles.highlight}>Established at MUJ &middot; Department of Physics</div>
        </motion.div>

        <motion.div
          className={styles.statsGrid}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
        >
          {aboutStats.map((s) => (
            <motion.div
              key={s.label}
              className={styles.statCard}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className={styles.statValue}>{s.value}</div>
              <div className={styles.statLabel}>{s.label}</div>
            </motion.div>
          ))}
        </motion.div>

        <SectionTitle>Areas of Activity</SectionTitle>
        <motion.div
          className={styles.bentoGrid}
          variants={bentoVariants}
          initial="hidden"
          animate="visible"
        >
          {aboutActivities.map((a) => (
            <motion.div
              key={a.title}
              className={`glass-panel ${styles.bentoCard} ${a.span === 'wide' ? styles.wide : ''} ${a.span === 'full' ? styles.full : ''}`}
              variants={bentoItemVariants}
              whileHover={{ scale: 1.01, y: -3 }}
              whileTap={{ scale: 0.99 }}
            >
              <div
                className={styles.bentoAccent}
                style={{ background: `linear-gradient(180deg, ${a.color}, rgba(255,255,255,0.05))` }}
              />
              <div
                className={styles.bentoIconWrap}
                style={{ background: `${a.color}18`, borderColor: `${a.color}30`, color: a.color }}
              >
                {a.icon}
              </div>
              <h3>{a.title}</h3>
              <p>{a.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        <SectionTitle>Leadership</SectionTitle>
        <motion.div
          className={styles.teamGrid}
          variants={bentoVariants}
          initial="hidden"
          animate="visible"
        >
          {aboutLeadership.map((m) => (
            <motion.div
              key={m.name}
              className={styles.teamCard}
              variants={bentoItemVariants}
              whileHover={{ scale: 1.02, y: -3 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className={styles.teamAvatar}>{m.name.charAt(0)}</div>
              <div className={styles.teamRole}>{m.role}</div>
              <div className={styles.teamName}>{m.name}</div>
              <div className={styles.teamDept}>{m.dept}</div>
            </motion.div>
          ))}
        </motion.div>
      </main>
    </div>
  )
}
