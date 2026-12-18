import { useState } from 'react'
import { LanguageContext } from './languageContext.js'
import { translations } from '../data/translations.js'

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState('en')
  const value = { language, setLanguage, copy: translations[language] }

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}
