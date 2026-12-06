'use client'

import { motion } from 'framer-motion'
import Navbar from '../../components/Navbar'
import SplineBackground from '../../components/SplineBackground'
import styles from './blog.module.css'

export default function Blog()
{
  return (
    <div className="top-scroll-fade">
      <SplineBackground
        src="https://my.spline.design/thebluemarble-3BkvTwYV0pmMUmjMet2lcF95/"
        title="The Blue Marble - Blog"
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
            Blog
          </motion.h1>
          <motion.p
            className="page-subtitle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            Stories from the cosmos
          </motion.p>
        </div>

        <motion.div
          className={`glass-panel ${styles.blogContainer}`}
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
        >
          <motion.div
            className={styles.blogPlaceholder}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.45 }}
          >
            <motion.div
              className={styles.icon}
              animate={{ rotate: [0, 10, -10, 0], opacity: [0.45, 0.85, 0.45] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              &#9733;
            </motion.div>
            <h2>Blog Posts Coming Soon</h2>
            <p>
              This space is reserved for articles, updates, and stories from the Cosmos Science Club. Check back soon for our first post.
            </p>
          </motion.div>
        </motion.div>
      </main>
    </div>
  )
}
