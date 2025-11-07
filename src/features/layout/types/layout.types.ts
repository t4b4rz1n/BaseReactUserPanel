import { type ReactNode } from "react";

export interface NavItem {
  name: string;
  icon: ReactNode;
  path: string;
}

export interface LayoutProps {
  children: ReactNode;
}

export interface AppbarProps {
  onMenuClick?: () => void;
  title?: string;
}

export interface NotificationItem {
  id: string;
  message: string;
  timestamp: Date;
  read: boolean;
  type?: "info" | "warning" | "error" | "success";
}

export interface NotificationsInterface {
  id: number;
  link: string;
  text: string;
  seen: boolean;
  time: string;
  user: number;
}

export interface NotificationHistoryInterface {
  id: number;
  link: string;
  text: string;
  seen: boolean;
  time: string;
  user: number;
}

export interface TabConfig {
  tabName: string;
  icon: JSX.Element;
  href: string;
  dynamicLabel?: (data: any) => string | number | JSX.Element;
}

export interface PageConfig {
  id: string;
  pattern: string;
  exact?: boolean;
  activeTabIndex?: number;
  priority?: number;
  validator?: (params: Record<string, string | undefined>) => boolean;
  getReturnHref?: (
    pathname: string,
    params: Record<string, string | undefined>
  ) => string;
  getTabs: (
    pathname: string,
    params: Record<string, string | undefined>,
    t: any
  ) => TabConfig[];
}

export interface FeedbackFormData {
  title: string;
  description: string;
}

export interface CreateTeamDialogProps {
  teamSection?: boolean;
  refetch?: () => void;
}

export interface SubscriptionLevelProps {
  hasInfo?: boolean;
}

export interface CreateTeamRequest {
  name: string;
  user: number | string;
}

export interface TeamInterface {
  id: number;
  name: string;
  created_at?: string;
  updated_at?: string;
  user: number | string;
}
