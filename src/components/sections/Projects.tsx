import { useI18n } from '../../i18n'
import SectionTitle from '../common/SectionTitle'
import styles from './Projects.module.css'

export default function Projects() {
  const { t } = useI18n()

  return (
    <section id="projects" className={`section ${styles.projects}`}>
      <div className="container">
        <SectionTitle number="04" title={t.projects.title} />

        <div className={styles.grid}>
          {t.projects.items.map((project, i) => (
            <div
              key={i}
              className={`${styles.card} ${project.featured ? styles.featured : ''}`}
              style={{ '--rotation': `${(i % 2 === 0 ? -1 : 1) * (1 + i * 0.5)}deg` } as React.CSSProperties}
            >
              <div className={styles.cardInner}>
                <div className={styles.cardHeader}>
                  <span className={styles.projectNumber}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {project.featured && (
                    <span className={styles.featuredBadge}>{t.projects.featured}</span>
                  )}
                </div>

                <h3 className={styles.title}>{project.title}</h3>
                <p className={styles.description}>{project.description}</p>

                <div className={styles.tags}>
                  {project.technologies.map((tech) => (
                    <span key={tech} className={styles.tag}>
                      {tech}
                    </span>
                  ))}
                </div>

                <div className={styles.links}>
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.link}
                  >
                    {t.projects.repo} ↗
                  </a>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.link}
                    >
                      {t.projects.live} ↗
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
