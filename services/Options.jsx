import {
  Folder,
  Home,
  LayoutDashboardIcon,
  WalletCardsIcon,
} from "lucide-react";

export const WoekspaceMenu = [
  {
    name: "Home",
    icon: Home,
    path: "/workspace",
  },
  {
    name: "Projects",
    icon: Folder,
    path: "/workspace/folder",
  },
  {
    name: "Templates",
    icon: LayoutDashboardIcon,
    path: "/workspace/templates",
  },
  {
    name: "Billing",
    icon: WalletCardsIcon,
    path: "/workspace/billing",
  },
];
