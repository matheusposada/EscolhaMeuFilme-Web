import type { IconType } from 'react-icons'
import {
  FaBolt,
  FaCompass,
  FaDragon,
  FaExplosion,
  FaFaceLaughSquint,
  FaFilm,
  FaGhost,
  FaHatCowboy,
  FaHeart,
  FaLandmark,
  FaMagnifyingGlass,
  FaMasksTheater,
  FaMusic,
  FaPeopleRoof,
  FaPersonMilitaryRifle,
  FaRocket,
  FaTv,
  FaUserSecret,
  FaVideo,
  FaWandMagicSparkles,
} from 'react-icons/fa6'

// Chaves iguais aos nomes que a API devolve (minúsculas, com acento).
export const GENRE_ICONS: Partial<Record<string, IconType>> = {
  ação: FaExplosion,
  animação: FaWandMagicSparkles,
  aventura: FaCompass,
  'cinema tv': FaTv,
  comédia: FaFaceLaughSquint,
  crime: FaUserSecret,
  documentário: FaVideo,
  drama: FaMasksTheater,
  família: FaPeopleRoof,
  fantasia: FaDragon,
  faroeste: FaHatCowboy,
  'ficção científica': FaRocket,
  guerra: FaPersonMilitaryRifle,
  história: FaLandmark,
  mistério: FaMagnifyingGlass,
  música: FaMusic,
  romance: FaHeart,
  terror: FaGhost,
  thriller: FaBolt,
}

export const DEFAULT_GENRE_ICON: IconType = FaFilm
