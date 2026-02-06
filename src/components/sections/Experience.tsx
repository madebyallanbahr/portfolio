import { useI18n } from '../../i18n'
import SectionTitle from '../common/SectionTitle'
import styles from './Experience.module.css'

export default function Experience() {
  const { t } = useI18n()

  return (
    <section id="experience" className={`section ${styles.experience}`}>
      <div className="container">
        <SectionTitle number="03" title={t.experience.title} />

        <div className={styles.timeline}>
          {t.experience.roles.map((exp, i) => (
            <div key={i} className={styles.card}>
              <div className={styles.node} />
              <div className={styles.cardContent}>
                <div className={styles.header}>
                  <h3 className={styles.role}>{exp.role}</h3>
                  <span className={styles.company}>{exp.company}</span>
                </div>
                <span className={styles.period}>{exp.period}</span>

                <ul className={styles.list}>
                  {exp.description.map((item, j) => (
                    <li key={j} className={styles.listItem}>
                      {item}
                    </li>
                  ))}
                </ul>

                <div className={styles.tags}>
                  {exp.technologies.map((tech) => (
                    <span key={tech} className={styles.tag}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
