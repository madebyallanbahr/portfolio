import { useState, useEffect, useCallback } from 'react'
import { useI18n } from '../../i18n'
import BrutalButton from '../common/BrutalButton'
import styles from './Header.module.css'

interface HeaderProps {
  activeSection: string
}

const navKeys = [
  { key: 'about' as const, href: '#about' },
  { key: 'experience' as const, href: '#experience' },
  { key: 'projects' as const, href: '#projects' },
  { key: 'education' as const, href: '#education' },
  { key: 'contact' as const, href: '#contact' },
]

export default function Header({ activeSection }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const { locale, t, toggleLocale } = useI18n()

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const closeMenu = useCallback(() => setMenuOpen(false), [])

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a href="#hero" className={styles.logo}>
          AB<span className={styles.accent}>.</span>
        </a>

        <nav className={`${styles.nav} ${menuOpen ? styles.open : ''}`}>
          {navKeys.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`${styles.link} ${activeSection === item.key ? styles.active : ''}`}
              onClick={closeMenu}
            >
              {t.nav[item.key]}
            </a>
          ))}

          <button className={styles.langToggle} onClick={toggleLocale} aria-label="Toggle language">
            {locale === 'en' ? 'PT' : 'EN'}
          </button>

          <BrutalButton href="/cv.pdf" download variant="primary" className={styles.cvBtn}>
            {t.nav.downloadCv}
          </BrutalButton>
        </nav>

        <div className={styles.mobileActions}>
          <button className={styles.langToggleMobile} onClick={toggleLocale} aria-label="Toggle language">
            {locale === 'en' ? 'PT' : 'EN'}
          </button>
          <button
            className={`${styles.hamburger} ${menuOpen ? styles.open : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  )
}
