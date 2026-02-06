import styles from './SectionTitle.module.css'

interface SectionTitleProps {
  number: string
  title: string
  className?: string
}

export default function SectionTitle({ number, title, className = '' }: SectionTitleProps) {
  return (
    <div className={`${styles.wrapper} ${className}`}>
      <span className={styles.number}>{number}/</span>
      <h2 className={styles.title}>{title}</h2>
      <div className={styles.line} />
    </div>
  )
}
