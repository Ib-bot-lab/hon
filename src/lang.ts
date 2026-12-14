import { createContext, useCallback, useContext } from 'react'
import type { Lang, Text } from './content/site'

type LangState = { lang: Lang; setLang: (lang: Lang) => void }

export const LangContext = createContext<LangState | null>(null)

export const useLang = () => {
  const state = useContext(LangContext)
  if (!state) throw new Error('useLang must be used inside LangContext')
  return state
}

/** Returns a function that picks the current language from a Text. */
export const useT = () => {
  const { lang } = useLang()
  return useCallback((text: Text) => text[lang], [lang])
}
