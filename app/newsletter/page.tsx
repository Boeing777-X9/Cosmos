"use client"

import { useState } from "react"
import Navbar from "../../components/Navbar"
import SplineBackground from "../../components/SplineBackground"
import { newsletterIssues } from "../../data/newsletter"
import styles from "./newsletter.module.css"

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? ""
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? ""

async function saveEmailToSupabase(email: string): Promise<{ error: string | null }>
{
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY)
  {
    return { error: "Newsletter signups are opening soon." }
  }

  try
  {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/newsletter_subscribers`,
    {
      method: "POST",
      headers:
      {
        "Content-Type": "application/json",
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        Prefer: "return=minimal",
      },
      body: JSON.stringify({ email }),
    })

    if (!res.ok)
    {
      const err = await res.json().catch(() => ({}))
      if (res.status === 409 || err?.code === "23505")
      {
        return { error: null }
      }
      return { error: err?.message ?? "Something went wrong." }
    }

    return { error: null }
  }
  catch
  {
    return { error: "Network error — please try again." }
  }
}

export default function NewsletterPage()
{
  const [email, setEmail] = useState("")
  const [subscribed, setSubscribed] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState("")

  async function handleSubscribe(e: React.FormEvent)
  {
    e.preventDefault()
    if (!email.trim()) return

    setLoading(true)
    setErrorMsg("")
    const { error } = await saveEmailToSupabase(email.trim())
    setLoading(false)

    if (error)
    {
      setErrorMsg(error)
    }
    else
    {
      setSubscribed(true)
    }
  }

  return (
    <div className="top-scroll-fade">
      <SplineBackground
        src="https://my.spline.design/thebluemarble-keVOvs2KGeZ0M1B681M26QT7/"
        title="The Blue Marble - Newsletter"
        variant="subpage"
      />

      <Navbar />

      <main className="page-shell">
        <div className="page-header">
          <h1 className="page-title">NEWSLETTER</h1>
          <p className="page-subtitle">COSMOS · THE SCIENCE CLUB · 2026–2027</p>
        </div>

        <div className="section-pill-heading">
          <div className="section-pill-label">STAY IN THE LOOP</div>
        </div>

        <div className={`glass-panel ${styles.subscribeCard}`}>
          <div className={styles.eyebrow}>Cosmos - The Science club</div>
          <div className={styles.subscribeTitle}>Be the first to read</div>
          <p className={styles.subscribeSub}>
            Our newsletter is coming soon. Drop your email and you&apos;ll be the first to know when we launch.
          </p>

          {subscribed ? (
            <div className={styles.subscribedMsg}>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
              You&apos;re on the list — we&apos;ll reach out soon!
            </div>
          ) : (
            <>
              <form className={styles.form} onSubmit={handleSubscribe}>
                <input
                  className={styles.input}
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={loading}
                />
                <button
                  className={styles.submitBtn}
                  type="submit"
                  disabled={loading}
                >
                  {loading ? "..." : "NOTIFY ME"}
                </button>
              </form>

              {errorMsg && <div className={styles.errorMsg}>{errorMsg}</div>}
            </>
          )}
        </div>

        <div className="section-pill-heading">
          <div className="section-pill-label">UPCOMING ISSUES</div>
        </div>

        <div className={styles.issuesGrid}>
          {newsletterIssues.map((issue) => (
            <div key={issue.id} className={`glass-panel ${styles.issueCard}`}>
              <div className={styles.issueCover}>
                <svg
                  className={styles.issueAtom}
                  width="60"
                  height="60"
                  viewBox="0 0 56 56"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <ellipse cx="28" cy="28" rx="26" ry="10" stroke="white" strokeWidth="1.5" />
                  <ellipse cx="28" cy="28" rx="26" ry="10" stroke="white" strokeWidth="1.5" transform="rotate(60 28 28)" />
                  <ellipse cx="28" cy="28" rx="26" ry="10" stroke="white" strokeWidth="1.5" transform="rotate(120 28 28)" />
                  <circle cx="28" cy="28" r="4" fill="white" opacity="0.6" />
                </svg>

                <div className={styles.issueTag}>UPCOMING</div>
                <div className={styles.issueNumber}>{issue.issue}</div>
              </div>

              <div className={styles.issueBody}>
                <div className={styles.issueTitleUpcoming}>UPCOMING</div>
                <div className={styles.issueSubtitle}>{issue.subtitle}</div>
                <div className={styles.issueAccent} />
                <p className={styles.issueExcerpt}>{issue.excerpt}</p>
                <div className={styles.issueStatus}>
                  <div className={styles.comingDot} />
                  COMING SOON
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
