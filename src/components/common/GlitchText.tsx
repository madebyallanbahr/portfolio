import styles from './GlitchText.module.css'

interface GlitchTextProps {
  text: string
  tag?: 'h1' | 'h2' | 'h3' | 'span'
  className?: string
}

export default function GlitchText({ text, tag: Tag = 'h1', className = '' }: GlitchTextProps) {
  return (
    <Tag className={`${styles.glitch} ${className}`} data-text={text}>
      {text}
    </Tag>
  )
}
