import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'
import type { Locale, Translations } from './types'
import { en } from './en'
import { pt } from './pt'

const translationsMap: Record<Locale, Translations> = { en, pt }

interface I18nContextType {
  locale: Locale
  t: Translations
  toggleLocale: () => void
}

const I18nContext = createContext<I18nContextType | null>(null)

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('locale') as Locale
      if (saved === 'en' || saved === 'pt') return saved
      // Default based on browser language
      return navigator.language.startsWith('pt') ? 'pt' : 'en'
    }
    return 'en'
  })

  const toggleLocale = useCallback(() => {
    setLocale((prev) => {
      const next = prev === 'en' ? 'pt' : 'en'
      localStorage.setItem('locale', next)
      document.documentElement.lang = next === 'pt' ? 'pt-BR' : 'en'
      return next
    })
  }, [])

  return (
    <I18nContext.Provider value={{ locale, t: translationsMap[locale], toggleLocale }}>
      {children}
    </I18nContext.Provider>
  )
}

export function useI18n(): I18nContextType {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used within I18nProvider')
  return ctx
}
