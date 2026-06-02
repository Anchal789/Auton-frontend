import {
  LayoutDashboard,
  FolderKanban,
  BarChart3,
  Sparkles,
  Terminal,
  GitBranch,
  Users
} from "lucide-react";
import { NavSection } from "../types/ui/Sidebar";

export const navSections: Array<NavSection> = [
  {
    label: "Overview",
    items: [
      { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard" },
      { icon: BarChart3, label: "Analytics", path: "/analytics" },
    ],
  },
  {
    label: "Workspace",
    items: [
      { icon: FolderKanban, label: "Projects", path: "/projects", badge: 6, badgeColor: "bg-blue-500/20 text-blue-400" },
      { icon: Sparkles, label: "AI Review Queue", path: "/dashboard", badge: 36, badgeColor: "bg-yellow-500/20 text-yellow-400" },
    ],
  },
  {
    label: "DevOps",
    items: [
      { icon: Terminal, label: "Engine Room", path: "/projects" },
      { icon: GitBranch, label: "Integrations", path: "/settings" },
      { icon: Users, label: "Team", path: "/settings" },
    ],
  },
];
