import { useState } from 'react'
import { personalInfo } from '../../data/portfolio'
import { useI18n } from '../../i18n'
import GlitchText from '../common/GlitchText'
import BrutalButton from '../common/BrutalButton'
import styles from './Contact.module.css'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const { t } = useI18n()

  const copyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section id="contact" className={`section ${styles.contact}`}>
      <div className="container">
        <div className={styles.content}>
          <span className={styles.number}>06/</span>

          <GlitchText text={t.contact.headline} tag="h2" className={styles.headline} />

          <div className={styles.emailRow}>
            <span className={styles.email}>{personalInfo.email}</span>
            <button className={styles.copyBtn} onClick={copyEmail}>
              {copied ? t.contact.copied : t.contact.copy}
            </button>
          </div>

          <div className={styles.links}>
            <a
              href={personalInfo.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
            >
              {t.contact.github}
            </a>
            <a
              href={personalInfo.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
            >
              {t.contact.linkedin}
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className={styles.socialLink}
            >
              {t.contact.email}
            </a>
          </div>

          <div className={styles.cta}>
            <BrutalButton href="/cv.pdf" download variant="primary">
              {t.nav.downloadCv}
            </BrutalButton>
          </div>
        </div>
      </div>
    </section>
  )
}
