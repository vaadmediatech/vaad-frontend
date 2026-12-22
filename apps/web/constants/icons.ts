import { brandIcons } from "@vaad/assets/icons"
import {
  ChevronDownIcon,
  HeartIcon,
  MapPinIcon,
  MenuIcon,
  PauseIcon,
  PlayIcon,
  ShoppingCartIcon,
} from "lucide-react"

export const icons = {
  ...brandIcons,
  ChevronDown: ChevronDownIcon,
  Heart: HeartIcon,
  MapPin: MapPinIcon,
  Menu: MenuIcon,
  Pause: PauseIcon,
  Play: PlayIcon,
  ShoppingCart: ShoppingCartIcon,
} as const
