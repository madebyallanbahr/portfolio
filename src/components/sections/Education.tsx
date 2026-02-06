import { useI18n } from '../../i18n'
import SectionTitle from '../common/SectionTitle'
import styles from './Education.module.css'

export default function Education() {
  const { t } = useI18n()

  return (
    <section id="education" className={`section ${styles.education}`}>
      <div className="container">
        <SectionTitle number="05" title={t.education.title} />

        {/* ACADEMIC */}
        <div className={styles.academic}>
          {t.education.academic.map((edu, i) => (
            <div key={i} className={styles.academicCard}>
              <span className={styles.institution}>{edu.institution}</span>
              <h3 className={styles.degree}>{edu.degree}</h3>
              <span className={styles.period}>{edu.period}</span>
            </div>
          ))}
        </div>

        {/* COURSES */}
        <div className={styles.courses}>
          <h3 className={styles.coursesTitle}>{t.education.coursesTitle}</h3>
          <div className={styles.courseList}>
            {t.education.courses.map((course, i) => (
              <div key={i} className={styles.courseItem}>
                <span className={styles.courseName}>{course.name}</span>
                <span className={styles.coursePlatform}>{course.platform}</span>
                <span className={styles.courseYear}>{course.year}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
