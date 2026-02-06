import styles from './BrutalButton.module.css'

interface BrutalButtonProps {
  children: React.ReactNode
  href?: string
  onClick?: () => void
  variant?: 'primary' | 'secondary' | 'ghost'
  download?: boolean
  className?: string
  target?: string
  rel?: string
}

export default function BrutalButton({
  children,
  href,
  onClick,
  variant = 'primary',
  download,
  className = '',
  target,
  rel,
}: BrutalButtonProps) {
  const cls = `${styles.button} ${styles[variant]} ${className}`

  if (href) {
    return (
      <a
        href={href}
        className={cls}
        download={download || undefined}
        target={target}
        rel={rel}
      >
        {children}
      </a>
    )
  }

  return (
    <button className={cls} onClick={onClick}>
      {children}
    </button>
  )
}
