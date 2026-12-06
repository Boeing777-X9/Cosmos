"use client"

import { useState } from "react"
import Navbar from "../../components/Navbar"
import SplineBackground from "../../components/SplineBackground"
import styles from "./join.module.css"

const YEARS = ["1", "2", "3", "4"]
const STAY_OPTIONS = ["Dayscholar", "Hostel (GHS)", "PG (Outside)"]

export default function MembershipPage()
{
  const [form, setForm] = useState(
  {
    name: "",
    regNumber: "",
    email: "",
    phone: "",
    year: "",
    stay: "",
    course: "",
    branch: "",
  })

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle")
  const [errorMsg, setErrorMsg] = useState("")

  const update = (key: string, value: string) =>
  {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) =>
  {
    e.preventDefault()

    if (!form.name || !form.regNumber || !form.email || !form.phone || !form.year || !form.stay)
    {
      setStatus("error")
      setErrorMsg("Please fill in all required fields.")
      return
    }

    if (!form.email.toLowerCase().endsWith("@muj.manipal.edu"))
    {
      setStatus("error")
      setErrorMsg("Please use your MUJ email id.")
      return
    }

    setStatus("submitting")
    setErrorMsg("")

    setStatus("success")
    setForm(
    {
      name: "",
      regNumber: "",
      email: "",
      phone: "",
      year: "",
      stay: "",
      course: "",
      branch: "",
    })
  }

  return (
    <div className="top-scroll-fade">
      <SplineBackground
        src="https://my.spline.design/thebluemarble-keVOvs2KGeZ0M1B681M26QT7/"
        title="The Blue Marble - Membership"
        variant="subpage"
      />

      <Navbar />

      <main className={styles.overlay}>
        <form className={`glass-panel ${styles.card}`} onSubmit={handleSubmit}>
          <div className={styles.eyebrow}>Cosmos · Membership</div>
          <h1 className={styles.title}>Become a Member</h1>
          <p className={styles.subtitle}>Fill in your details to join Cosmos.</p>

          <div className={styles.field}>
            <label htmlFor="name">Name</label>
            <input
              id="name"
              type="text"
              placeholder="Full name"
              value={form.name}
              onChange={(e) => update("name", e.target.value)}
            />
          </div>

          <div className={styles.fieldGrid}>
            <div className={styles.field}>
              <label htmlFor="regNumber">Registration Number</label>
              <input
                id="regNumber"
                type="text"
                placeholder="e.g. 23XXXXXXXX"
                value={form.regNumber}
                onChange={(e) => update("regNumber", e.target.value)}
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="phone">Phone Number</label>
              <input
                id="phone"
                type="tel"
                placeholder="10-digit number"
                value={form.phone}
                onChange={(e) => update("phone", e.target.value)}
              />
            </div>
          </div>

          <div className={styles.field}>
            <label htmlFor="email">MUJ Email ID</label>
            <input
              id="email"
              type="email"
              placeholder="yourname@muj.manipal.edu"
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
            />
          </div>

          <div className={styles.fieldGrid}>
            <div className={styles.field}>
              <label htmlFor="year">Year</label>
              <select id="year" value={form.year} onChange={(e) => update("year", e.target.value)}>
                <option value="">Select year</option>
                {YEARS.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.field}>
              <label htmlFor="stay">Stay Type</label>
              <select id="stay" value={form.stay} onChange={(e) => update("stay", e.target.value)}>
                <option value="">Select option</option>
                {STAY_OPTIONS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className={styles.fieldGrid}>
            <div className={styles.field}>
              <label htmlFor="course">Course</label>
              <input
                id="course"
                type="text"
                placeholder="e.g. B.Tech"
                value={form.course}
                onChange={(e) => update("course", e.target.value)}
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="branch">Branch</label>
              <input
                id="branch"
                type="text"
                placeholder="e.g. CSE"
                value={form.branch}
                onChange={(e) => update("branch", e.target.value)}
              />
            </div>
          </div>

          <button className={styles.submitBtn} type="submit" disabled={status === "submitting"}>
            {status === "submitting" ? "SUBMITTING..." : "SUBMIT"}
          </button>

          {status === "error" && (
            <div className={`${styles.statusMsg} ${styles.statusError}`}>{errorMsg}</div>
          )}
          {status === "success" && (
            <div className={`${styles.statusMsg} ${styles.statusSuccess}`}>
              You&apos;re in! Welcome to Cosmos.
            </div>
          )}
        </form>
      </main>
    </div>
  )
}
