import {
  LuActivity, LuBell, LuCalendar, LuCamera, LuCloud, LuDownload, LuFolder, LuHeart, LuHouse,
  LuImage, LuLock, LuMail, LuMapPin, LuMessageSquare, LuMoon, LuPlus, LuSearch, LuSend,
  LuSettings, LuStar, LuTag, LuUser, LuZap,
} from '@fluixi-icons/jsx/lucide';
import {
  TrBell, TrCalendar, TrCamera, TrFolder, TrHome, TrMessage, TrPhoto, TrPlus, TrSend,
  TrSettings, TrTag, TrUser,
} from '@fluixi-icons/jsx/tabler/outline';
import {
  PhBell, PhCalendar, PhCamera, PhChatCircle, PhFolder, PhGear, PhHouse, PhImage,
  PhPaperPlaneTilt, PhPlus, PhTag, PhUser,
} from '@fluixi-icons/jsx/phosphor/regular';
import { PhHouseBold } from '@fluixi-icons/jsx/phosphor/bold';
import {
  MsAdd, MsCalendarMonth, MsChat, MsFolder, MsHome, MsImage, MsNotifications, MsPerson,
  MsPhotoCamera, MsSell, MsSend, MsSettings,
} from '@fluixi-icons/jsx/material-symbols/rounded';
import { MsHome as MsHomeFilled } from '@fluixi-icons/jsx/material-symbols/rounded-filled';
import { HiHome as HiHomeSolid } from '@fluixi-icons/jsx/heroicons/24/solid';
import { HiHome } from '@fluixi-icons/jsx/heroicons/24/outline';
import { RxActivityLog, RxHome } from '@fluixi-icons/jsx/radix';
import { FaUser } from '@fluixi-icons/jsx/font-awesome/solid';
import { BiAlarm } from '@fluixi-icons/jsx/bootstrap';
import { RiHomeLine } from '@fluixi-icons/jsx/remix';
import { IoHome } from '@fluixi-icons/jsx/iconoir/regular';
import { MdHome } from '@fluixi-icons/jsx/material-design/outlined';
import { OcGitBranch } from '@fluixi-icons/jsx/octicons/24';
import { SiGithub } from '@fluixi-icons/jsx/simple-icons';
import { FlFr } from '@fluixi-icons/jsx/flags/4x3';

export type IconComponent = (props: { size?: number | string; [key: string]: unknown }) => unknown;

/** Icons that drift behind the hero, three rows of them. */
export const MARQUEE: IconComponent[][] = [
  [LuHouse, LuSearch, LuHeart, LuStar, LuZap, LuBell, LuCloud, LuCamera, LuUser, LuMail, LuLock, LuCalendar],
  [TrFolder, TrPhoto, TrSend, TrTag, TrSettings, PhGear, PhChatCircle, PhPaperPlaneTilt, MsHome, MsSettings, MsPerson, MsSend],
  [LuFolder, LuImage, LuDownload, LuSend, LuMoon, LuMapPin, LuTag, LuMessageSquare, LuPlus, LuSettings, PhHouse, TrHome],
];

/** The same idea, house, in six sets. */
export const VOICES: { set: string; Icon: IconComponent }[] = [
  { set: 'Lucide', Icon: LuHouse },
  { set: 'Phosphor bold', Icon: PhHouseBold },
  { set: 'Material Symbols filled', Icon: MsHomeFilled },
  { set: 'Tabler', Icon: TrHome },
  { set: 'Heroicons solid', Icon: HiHomeSolid },
  { set: 'Radix', Icon: RxHome },
];

export const DEMO_SETS = ['Lucide', 'Material Symbols', 'Phosphor', 'Tabler'] as const;
export type DemoSet = (typeof DEMO_SETS)[number];

/** The demo interface, drawn with each set: navigation, toolbar and card icons. */
export const DEMO: Record<DemoSet, { nav: IconComponent[]; toolbar: IconComponent[]; cards: IconComponent[]; search: IconComponent }> = {
  Lucide: {
    nav: [LuHouse, LuFolder, LuCalendar, LuMessageSquare, LuImage, LuSettings],
    toolbar: [LuBell, LuPlus, LuUser],
    cards: [LuSend, LuCamera, LuTag],
    search: LuSearch,
  },
  'Material Symbols': {
    nav: [MsHome, MsFolder, MsCalendarMonth, MsChat, MsImage, MsSettings],
    toolbar: [MsNotifications, MsAdd, MsPerson],
    cards: [MsSend, MsPhotoCamera, MsSell],
    search: LuSearch,
  },
  Phosphor: {
    nav: [PhHouse, PhFolder, PhCalendar, PhChatCircle, PhImage, PhGear],
    toolbar: [PhBell, PhPlus, PhUser],
    cards: [PhPaperPlaneTilt, PhCamera, PhTag],
    search: LuSearch,
  },
  Tabler: {
    nav: [TrHome, TrFolder, TrCalendar, TrMessage, TrPhoto, TrSettings],
    toolbar: [TrBell, TrPlus, TrUser],
    cards: [TrSend, TrCamera, TrTag],
    search: LuSearch,
  },
};

/** One tile per set: id for its page, licence and styles, and a sample icon. */
export const SETS: { id: string; name: string; meta: string; Icon: IconComponent; tint: string; ink: string }[] = [
  { id: 'lucide', name: 'Lucide', meta: 'ISC · one style', Icon: LuActivity, tint: '#e3f4ee', ink: '#0b6b5a' },
  { id: 'material-symbols', name: 'Material Symbols', meta: 'Apache-2.0 · 6 styles', Icon: MsHome, tint: '#fdeedd', ink: '#8a4b0b' },
  { id: 'tabler', name: 'Tabler Icons', meta: 'MIT · outline, filled', Icon: TrHome, tint: '#e6e9fc', ink: '#3341a3' },
  { id: 'phosphor', name: 'Phosphor', meta: 'MIT · 6 weights', Icon: PhHouse, tint: '#f3e6f7', ink: '#7a2f8f' },
  { id: 'heroicons', name: 'Heroicons', meta: 'MIT · 4 sizes', Icon: HiHome, tint: '#e5f1fb', ink: '#1f5f8f' },
  { id: 'font-awesome', name: 'Font Awesome Free', meta: 'CC BY 4.0 · solid, regular, brands', Icon: FaUser, tint: '#f6efd9', ink: '#7a5d0b' },
  { id: 'bootstrap', name: 'Bootstrap Icons', meta: 'MIT · one style', Icon: BiAlarm, tint: '#e8f3e1', ink: '#3d6b1f' },
  { id: 'remix', name: 'Remix Icon', meta: 'Apache-2.0 · v4.8.0', Icon: RiHomeLine, tint: '#e3f4ee', ink: '#0b6b5a' },
  { id: 'iconoir', name: 'Iconoir', meta: 'MIT · regular, solid', Icon: IoHome, tint: '#fdeedd', ink: '#8a4b0b' },
  { id: 'material-design', name: 'Material Design', meta: 'Apache-2.0 · 5 styles', Icon: MdHome, tint: '#e6e9fc', ink: '#3341a3' },
  { id: 'octicons', name: 'Octicons', meta: 'MIT · 16px, 24px', Icon: OcGitBranch, tint: '#f3e6f7', ink: '#7a2f8f' },
  { id: 'radix', name: 'Radix Icons', meta: 'MIT · 15px grid', Icon: RxActivityLog, tint: '#e5f1fb', ink: '#1f5f8f' },
  { id: 'simple-icons', name: 'Simple Icons', meta: 'CC0-1.0 · 3,472 brands', Icon: SiGithub, tint: '#f6efd9', ink: '#7a5d0b' },
  { id: 'flags', name: 'flag-icons', meta: 'MIT · 271 flags, 4:3 and 1:1', Icon: FlFr, tint: '#e8f3e1', ink: '#3d6b1f' },
];

export { LuSearch, LuStar, LuZap, LuHeart, LuCloud };
