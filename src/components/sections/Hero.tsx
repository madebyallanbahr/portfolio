import { personalInfo } from '../../data/portfolio'
import { useI18n } from '../../i18n'
import GlitchText from '../common/GlitchText'
import styles from './Hero.module.css'

export default function Hero() {
  const { t } = useI18n()

  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.content}>
        <div className={styles.label}>
          <span className={styles.number}>01/</span>
          <span>{t.hero.portfolio}</span>
        </div>

        <GlitchText text={personalInfo.name} tag="h1" className={styles.name} />

        <p className={styles.headline}>{t.hero.headline}</p>
        <p className={styles.sub}>{t.hero.subheadline}</p>

        <div className={styles.meta}>
          <span>{personalInfo.location}</span>
          <span className={styles.separator}>*</span>
          <span>{personalInfo.age} {t.hero.yearsOld}</span>
        </div>
      </div>

      <div className={styles.scroll}>
        <span>{t.hero.scroll}</span>
        <div className={styles.scrollLine} />
      </div>

      <div className={styles.decorLeft} aria-hidden="true" />
      <div className={styles.decorRight} aria-hidden="true" />
    </section>
  )
}
