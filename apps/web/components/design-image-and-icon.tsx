import type { ComponentProps } from "react"
import { AlertCircleIcon, AlertTriangleIcon, ArrowLeftIcon, ArrowRightIcon, BackpackIcon, BarChart2Icon, BarChart3Icon, BellIcon, BoxesIcon, CameraIcon, CheckCircle2Icon, ChevronDownIcon, ChevronRightIcon, ClipboardListIcon, ClockIcon, CoffeeIcon, CopyIcon, CreditCardIcon, ExternalLinkIcon, EyeIcon, FileSpreadsheetIcon, FootprintsIcon, HeadphonesIcon, ImagePlusIcon, KeyRoundIcon, LayoutDashboardIcon, LayoutGridIcon, LockIcon, LogOutIcon, MailIcon, MailCheckIcon, MapPinIcon, MinusIcon, PackageIcon, PackageCheckIcon, PlusIcon, ReceiptIcon, SearchIcon, SearchXIcon, SettingsIcon, ShieldAlertIcon, ShieldCheckIcon, ShoppingBagIcon, ShoppingCartIcon, SlidersHorizontalIcon, SparklesIcon, StarIcon, StoreIcon, TagsIcon, Trash2Icon, TrendingUpIcon, TruckIcon, UserIcon, UserPlusIcon, UsersIcon, WalletIcon, WatchIcon, XIcon, XCircleIcon } from "lucide-react"

const icons = {
  "alert-circle": AlertCircleIcon,
  "alert-triangle": AlertTriangleIcon,
  "arrow-left": ArrowLeftIcon,
  "arrow-right": ArrowRightIcon,
  "backpack": BackpackIcon,
  "bar-chart-2": BarChart2Icon,
  "bar-chart-3": BarChart3Icon,
  "bell": BellIcon,
  "boxes": BoxesIcon,
  "camera": CameraIcon,
  "check-circle-2": CheckCircle2Icon,
  "chevron-down": ChevronDownIcon,
  "chevron-right": ChevronRightIcon,
  "clipboard-list": ClipboardListIcon,
  "clock": ClockIcon,
  "coffee": CoffeeIcon,
  "copy": CopyIcon,
  "credit-card": CreditCardIcon,
  "external-link": ExternalLinkIcon,
  "eye": EyeIcon,
  "file-spreadsheet": FileSpreadsheetIcon,
  "footprints": FootprintsIcon,
  "headphones": HeadphonesIcon,
  "image-plus": ImagePlusIcon,
  "key-round": KeyRoundIcon,
  "layout-dashboard": LayoutDashboardIcon,
  "layout-grid": LayoutGridIcon,
  "lock": LockIcon,
  "log-out": LogOutIcon,
  "mail": MailIcon,
  "mail-check": MailCheckIcon,
  "map-pin": MapPinIcon,
  "minus": MinusIcon,
  "package": PackageIcon,
  "package-check": PackageCheckIcon,
  "plus": PlusIcon,
  "receipt": ReceiptIcon,
  "search": SearchIcon,
  "search-x": SearchXIcon,
  "settings": SettingsIcon,
  "shield-alert": ShieldAlertIcon,
  "shield-check": ShieldCheckIcon,
  "shopping-bag": ShoppingBagIcon,
  "shopping-cart": ShoppingCartIcon,
  "sliders-horizontal": SlidersHorizontalIcon,
  "sparkles": SparklesIcon,
  "star": StarIcon,
  "store": StoreIcon,
  "tags": TagsIcon,
  "trash-2": Trash2Icon,
  "trending-up": TrendingUpIcon,
  "truck": TruckIcon,
  "user": UserIcon,
  "user-plus": UserPlusIcon,
  "users": UsersIcon,
  "wallet": WalletIcon,
  "watch": WatchIcon,
  "x": XIcon,
  "x-circle": XCircleIcon,
}

export function DesignIcon({ name, ...props }: ComponentProps<"svg"> & { name: keyof typeof icons }) {
  const Icon = icons[name]
  return <Icon strokeWidth={1.75} {...props} />
}

export function DesignImage({ alt = "", ...props }: ComponentProps<"img">) {
  // Prototype images use several external hosts with variable dimensions.
  // eslint-disable-next-line @next/next/no-img-element
  return <img alt={alt} {...props} />
}
