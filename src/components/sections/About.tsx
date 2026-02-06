import { personalInfo, stack } from '../../data/portfolio'
import { useI18n } from '../../i18n'
import SectionTitle from '../common/SectionTitle'
import styles from './About.module.css'

export default function About() {
  const { t } = useI18n()

  return (
    <section id="about" className={`section ${styles.about}`}>
      <div className="container">
        <SectionTitle number="02" title={t.about.title} />

        <div className={styles.grid}>
          <div className={styles.bio}>
            <p className={styles.text}>{t.about.bio}</p>

            <div className={styles.info}>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>{t.about.age}</span>
                <span className={styles.infoValue}>{personalInfo.age}</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>{t.about.location}</span>
                <span className={styles.infoValue}>{personalInfo.location}</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>{t.about.languages}</span>
                <span className={styles.infoValue}>{t.about.languagesList.join(' / ')}</span>
              </div>
            </div>
          </div>

          <div className={styles.stackSection}>
            <h3 className={styles.stackTitle}>{t.about.techStack}</h3>
            <div className={styles.tags}>
              {stack.map((tech) => (
                <span key={tech} className={styles.tag}>
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.links}>
          <a
            href={personalInfo.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialLink}
          >
            GITHUB ↗
          </a>
          <a
            href={personalInfo.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialLink}
          >
            LINKEDIN ↗
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            className={styles.socialLink}
          >
            EMAIL ↗
          </a>
        </div>
      </div>
    </section>
  )
}
