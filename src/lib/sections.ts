import type { LucideIcon } from 'lucide-react'
import {
  Bookmark, Box, Building2, Film, Gamepad2, Handshake, HousePlus,
  Image, Luggage, Package, ShoppingCart, UtensilsCrossed, Wrench,
} from 'lucide-react'

export type SectionKey =
  | 'products' | 'films' | 'storage' | 'memories' | 'printing_3d' | 'remember'
  | 'places' | 'games' | 'agreements' | 'trips' | 'repairs' | 'home_purchases' | 'apartment'

export interface Section {
  key: SectionKey
  title: string
  hint: string
  icon: LucideIcon
}

// Порядок и названия строго по ТЗ №1 §4; иконки по №3 §4.1.
export const SECTIONS: Section[] = [
  { key: 'products', title: 'Продукты', hint: 'Список, каталог и история покупок', icon: ShoppingCart },
  { key: 'films', title: 'Фильмы', hint: 'Что посмотреть вместе', icon: Film },
  { key: 'storage', title: 'Хранение', hint: 'Что и где лежит в ячейке', icon: Package },
  { key: 'memories', title: 'На память', hint: 'Фотографии и истории', icon: Image },
  { key: 'printing_3d', title: '3D', hint: 'Идеи и очередь печати', icon: Box },
  { key: 'remember', title: 'Запомнить', hint: 'Заметки, которые важно не забыть', icon: Bookmark },
  { key: 'places', title: 'Вкусные новые места', hint: 'Куда хотим сходить', icon: UtensilsCrossed },
  { key: 'games', title: 'Игры', hint: 'Во что поиграть', icon: Gamepad2 },
  { key: 'agreements', title: 'Список договорённостей', hint: 'Наши общие решения', icon: Handshake },
  { key: 'trips', title: 'Путешествия', hint: 'Планы и идеи поездок', icon: Luggage },
  { key: 'repairs', title: 'Починить', hint: 'Поломки и улучшения', icon: Wrench },
  { key: 'home_purchases', title: 'Покупки домой', hint: 'Крупные вещи для дома', icon: HousePlus },
  { key: 'apartment', title: 'Наша квартира', hint: 'Варианты и идеи будущей квартиры', icon: Building2 },
]

export function findSection(key: string): Section | undefined {
  return SECTIONS.find((s) => s.key === key)
}
