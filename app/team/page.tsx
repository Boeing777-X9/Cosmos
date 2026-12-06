"use client"

import { useState } from "react"
import Image from "next/image"
import Navbar from "../../components/Navbar"
import SplineBackground from "../../components/SplineBackground"
import { coreMembers, executiveCommittee, facultyCoordinator, type Member } from "../../data/team"
import styles from "./team.module.css"

const LinkedInIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
)

const GitHubIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
)

function FlipCard({ name, role, photo, linkedin = "", github = "", quote = "" }: Member)
{
  const [flipped, setFlipped] = useState(false)
  const [imgError, setImgError] = useState(false)
  const hasLinks = linkedin || github

  return (
    <div className={styles.flipCard} onClick={() => setFlipped(f => !f)}>
      <div className={`${styles.flipCardInner}${flipped ? ` ${styles.isFlipped}` : ""}`}>
        <div className={styles.flipCardFront}>
          <div className={styles.cardPhoto}>
            {photo && !imgError ? (
              <Image
                src={photo}
                alt={name}
                fill
                sizes="(max-width: 640px) 46vw, 220px"
                className={styles.cardPhotoImg}
                onError={() => setImgError(true)}
              />
            ) : (
              <div className={styles.cardPhotoPlaceholder}>👤</div>
            )}
          </div>
          <div className={styles.cardInfo}>
            <div className={styles.cardName}>{name}</div>
            <div className={styles.cardAccentLine} />
            <div className={styles.cardRole}>{role}</div>

            {hasLinks && (
              <div className={styles.cardLinks}>
                {linkedin && (
                  <a
                    href={linkedin.trim()}
                    className={styles.cardLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${name} LinkedIn`}
                    onClick={e => e.stopPropagation()}
                  >
                    <LinkedInIcon />
                  </a>
                )}
                {github && (
                  <a
                    href={github.trim()}
                    className={styles.cardLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${name} GitHub`}
                    onClick={e => e.stopPropagation()}
                  >
                    <GitHubIcon />
                  </a>
                )}
              </div>
            )}
          </div>
        </div>

        <div className={styles.flipCardBack}>
          <div className={styles.cardBackInner}>
            <p className={styles.cardBackQuote} style={{ opacity: quote ? 1 : 0.25 }}>
              {quote || "✦"}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

function SectionHeading({ title }: { title: string })
{
  return (
    <div className="section-pill-heading">
      <div className="section-pill-label">{title}</div>
    </div>
  )
}

export default function TeamPage()
{
  return (
    <div className="top-scroll-fade">
      <SplineBackground
        src="https://my.spline.design/thebluemarble-keVOvs2KGeZ0M1B681M26QT7/"
        title="The Blue Marble - Team"
        variant="subpage"
      />

      <Navbar />

      <main className="page-shell">
        <div className="page-header">
          <h1 className="page-title">THE TEAM</h1>
          <p className="page-subtitle">COSMOS · THE SCIENCE CLUB · 2026–2027</p>
        </div>

        <div className={styles.domainSection}>
          <div className={styles.domainTitle}>Faculty Coordinator</div>
          <div className={styles.cardsGrid}>
            <FlipCard {...facultyCoordinator} />
          </div>
        </div>

        <SectionHeading title="EXECUTIVE COMMITTEE" />
        <div className={styles.domainSection}>
          <div className={styles.cardsGrid}>
            {executiveCommittee.map(m => <FlipCard key={m.name} {...m} />)}
          </div>
        </div>

        <SectionHeading title="CORE COMMITTEE" />
        <div className={styles.domainSection}>
          <div className={styles.cardsGrid}>
            {coreMembers.map(m => (
              <FlipCard key={m.name} {...m} />
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
