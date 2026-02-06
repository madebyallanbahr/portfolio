import styles from './Marquee.module.css'

interface MarqueeProps {
  text: string
  reverse?: boolean
  className?: string
}

export default function Marquee({ text, reverse = false, className = '' }: MarqueeProps) {
  const repeated = `${text} * `.repeat(10)

  return (
    <div className={`${styles.marquee} ${className}`} aria-hidden="true">
      <div className={`${styles.track} ${reverse ? styles.reverse : ''}`}>
        <span className={styles.content}>{repeated}</span>
        <span className={styles.content}>{repeated}</span>
      </div>
    </div>
  )
}
