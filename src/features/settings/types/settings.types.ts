export interface TeamInterface {
  id: number;
  name: string;
  created_at: string;
  updated_at: string;
  user: number;
}

export interface TeamMemberInterface {
  id: number;
  role: string;
  team: number;
  username: string;
  email: string;
  created_at: string;
  user: {
    id: number;
    username: string;
    email: string;
    profile_image: string | null;
  };
}

export interface InviteFieldsInterface {
  username_or_email: string;
}

export interface TeamInviteInterface {
  id: number;
  email: string;
  role: string;
  status: string;
  created_at: string;
  team: number;
}

export interface ProfileUpdateData {
  email?: string;
  first_name?: string;
  last_name?: string;
}


// Notification History Interface - following the existing pattern
export interface NotificationHistoryInterface {
  id: number;
  link: string;
  text: string;
  seen: boolean;
  time: string;
  user: number;
}

// Billing/License Types - following the actual license-based billing system
export interface LicenseInterface {
  id: number;
  title: string;
  description: string;
  rial_price: number;
  dollar_price: number;
  scan_limit: number;
  team_limit: number;
  team_member_limit: number;
  asset_limit: number;
  valid_from: string;
  valid_to: string;
  created_at: string;
  updated_at: string;
}

export interface LicenseDetails {
  title: string;
  description: string;
  team_limit: number;
  scan_limit: number;
  team_member_limit: number;
  asset_limit: number;
}

export interface ActiveLicenseInterface {
  user: number;
  license: LicenseDetails;
  team_limit: number;
  scan_limit: number;
  team_member_limit: number;
  asset_limit: number;
  valid_from: string;
  valid_to: string;
}

export interface UsageMetrics {
  used: number;
  total: number;
}

export interface Payment {
  payment_date: string;
  payment_status: string;
}

export interface OrderHistoryInterface {
  id: number;
  final_price: number;
  license: {
    id: number;
    title: string;
    description: string;
    team_limit: number;
    scan_limit: number;
    team_member_limit: number;
  };
  order_date: string;
  order_status: string;
  payment_method: string;
  payments: Payment[];
}

export type PaymentMethod = "zarinpal" | "nowpayments";

export interface PurchaseRequestData {
  license_id: number;
  method: PaymentMethod;
}

export interface MessageMediaType {
  mediaType: "text" | "image" | "video" | "audio" | "file";
  content: string;
  fileName?: string;
}

export interface TicketTypeInterface {
  id: number;
  name: string;
  description?: string;
}

export interface SupportTicketInterface {
  id: number;
  title: string;
  ticket_type: number; // ID reference to ticket type
  priority: "low" | "medium" | "high";
  status: "open" | "in_progress" | "closed";
  created_at: string;
  updated_at: string;
}

export interface MessageGetInterface {
  id: number;
  sender: {
    id: number;
    username: string;
    profile_image: string | null;
  };
  text: string | null;
  media: string | null;
  message_type: "text" | "image" | "video" | "audio" | "file" | null;
  seen: boolean;
  created_at: string;
  updated_at: string;
  ticket: number;
}

export type SettingsTab =
  | "profile"
  | "teams"
  | "billing"
  | "order-history"
  | "notifications"
  | "supports";

export interface SettingsPage {
  id: number;
  label: string;
  url: string;
  tab: SettingsTab;
}

// ============================================================================
// API Request/Response Types - Added for comprehensive typing
// ============================================================================

// Team API Types
export interface CreateTeamRequest {
  name: string;
}

export interface UpdateTeamMemberRoleRequest {
  role: string;
}

export interface TeamLogInterface {
  id: number;
  action: string;
  description: string;
  created_at: string;
  user: {
    id: number;
    username: string;
    email: string;
  };
}


export interface MarkNotificationRequest {
  notification_id: number;
}

// Support API Types
export interface CreateSupportTicketRequest {
  title: string;
  description: string;
  priority: "low" | "medium" | "high";
}

export interface SendMessageRequest {
  content: string;
  media_type: string;
  file?: File;
}

export interface UpdateTicketStatusRequest {
  status: "open" | "in_progress" | "closed";
}

// Billing API Types
export interface PaymentVerificationParams {
  Status: string;
  Authority: string;
  MerchantID?: string;
}

export interface PaymentResponse {
  data: {
    url: string;
  };
}

export interface LicenseUsageResponse {
  user: number;
  license: LicenseDetails;
  team_limit: number;
  scan_limit: number;
  team_member_limit: number;
  asset_limit: number;
  valid_from: string;
  valid_to: string;
}

// Generic API Response Types
export interface ApiError {
  message: string;
  code?: string;
  details?: Record<string, any>;
}

export interface SuccessResponse {
  message: string;
}

// Form Data Types
export interface ProfileFormData {
  first_name: string;
  last_name: string;
  email: string;
}

export interface TeamFormData {
  name: string;
}

export interface SupportTicketFormData {
  title: string;
  description: string;
  priority: "low" | "medium" | "high";
}

export interface MessageFormData {
  content: string;
  file?: File;
}
