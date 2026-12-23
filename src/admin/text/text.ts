import { useI18n } from '../../i18n/i18n.tsx'
import { en } from './en.ts'
import { ka } from './ka.ts'
import { ru } from './ru.ts'

const texts = { ru, en, ka }

/** a: тексты разделов. t: вход, выбор отеля и общие слова */
export function useText() {
  const { lang, t } = useI18n()
  return { a: texts[lang], t }
}
