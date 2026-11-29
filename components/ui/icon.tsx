import type { LucideIcon, LucideProps } from "lucide-react";
import {
  ArrowLeft,
  AtSign,
  Bell,
  Bookmark,
  Check,
  Ellipsis,
  Heart,
  House,
  Image as ImageGlyph,
  Lock,
  LogOut,
  MessageCircle,
  Moon,
  Pencil,
  Plus,
  Search,
  Settings,
  Share,
  SquarePen,
  Sun,
  Trash2,
  UserPlus,
  Users,
  X,
} from "lucide-react";

/**
 * Mazi's icon set — Lucide glyphs behind stable Mazi names, so call sites
 * don't change if the underlying library does. One stroke weight everywhere;
 * `filled` means "active": a heavier stroke, plus a fill for glyphs that read
 * well solid (heart, bookmark).
 */
type IconProps = Omit<LucideProps, "ref"> & {
  size?: number;
  filled?: boolean;
};

const STROKE = 1.75;
const STROKE_ACTIVE = 2.25;

function make(Glyph: LucideIcon, opts: { fillable?: boolean } = {}) {
  function Icon({ size = 20, filled = false, strokeWidth, ...props }: IconProps) {
    return (
      <Glyph
        size={size}
        aria-hidden
        absoluteStrokeWidth={false}
        strokeWidth={strokeWidth ?? (filled && !opts.fillable ? STROKE_ACTIVE : STROKE)}
        fill={filled && opts.fillable ? "currentColor" : "none"}
        {...props}
      />
    );
  }
  Icon.displayName = Glyph.displayName;
  return Icon;
}

export const HomeIcon = make(House);
export const SearchIcon = make(Search);
export const CommunitiesIcon = make(Users);
export const CreateIcon = make(SquarePen);
export const HeartIcon = make(Heart, { fillable: true });
export const CommentIcon = make(MessageCircle);
export const BookmarkIcon = make(Bookmark, { fillable: true });
export const ShareIcon = make(Share);
export const BellIcon = make(Bell);
export const SettingsIcon = make(Settings);
export const MoreIcon = make(Ellipsis);
export const CloseIcon = make(X);
export const ImageIcon = make(ImageGlyph);
export const BackIcon = make(ArrowLeft);
export const CheckIcon = make(Check);
export const SunIcon = make(Sun);
export const MoonIcon = make(Moon);
export const EditIcon = make(Pencil);
export const TrashIcon = make(Trash2);
export const LockIcon = make(Lock);
export const PlusIcon = make(Plus);
export const LogOutIcon = make(LogOut);
export const UserPlusIcon = make(UserPlus);
export const AtIcon = make(AtSign);
