import { Theme } from "@mui/material/styles";

export interface SidebarLogoProps {
	collapsed: boolean;
	theme: Theme;
}

export interface SidebarSearchProps {
	collapsed: boolean;
	theme: Theme;
}

export interface SidebarNavigationProps {
    collapsed: boolean;
    theme: Theme;
    isActive: (path: string) => boolean;
}

export interface SidebarStatusCardProps {
	collapsed: boolean;
	theme: Theme;
}

export interface SidebarFooterProps {
    collapsed: boolean;
    theme: Theme;
    isActive: (path: string) => boolean;
}

export interface SidebarToggleButtonProps {
    collapsed: boolean;
    setCollapsed: (val: boolean) => void;
    theme: Theme;
}

export interface NavItem {
  icon: React.ElementType;
  label: string;
  path: string;
  badge?: number;
  badgeColor?: string;
}

export interface NavSection {
  label: string;
  items: NavItem[];
}
