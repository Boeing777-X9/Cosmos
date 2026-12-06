import Link from 'next/link'
import Navbar from '../components/Navbar'
import SplineBackground from '../components/SplineBackground'
import styles from './home.module.css'

export default function Home()
{
  return (
    <div className={styles.stage}>
      <SplineBackground
        src="https://my.spline.design/thebluemarble-keVOvs2KGeZ0M1B681M26QT7/"
        title="The Blue Marble - Spline 3D Scene"
        variant="home"
      />

      <div className={styles.heroTitleWrap} aria-hidden="true">
        <h1 className={styles.heroTitle}>COSMOS</h1>
      </div>

      <Navbar />

      <div className={styles.footerCta}>
        <span className={styles.footerLabel}>The Science Club · MUJ</span>
        <Link href="/events" className={styles.footerLink}>
          EXPLORE EVENTS →
        </Link>
      </div>
    </div>
  )
}
