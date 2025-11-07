export interface UserProfile {
  id: number;
  username: string;
  email: string;
  profile_image: string | null;
}

export interface TeamInterface {
  id: number;
  name: string;
  created_at: string;
  updated_at: string;
  user: UserProfile;
}

export interface TeamMemberInterface {
  id: number;
  role: "owner" | "admin" | "user";
  team: number;
  created_at: string;
  user: UserProfile;
}

export interface InviteFieldsInterface {
  username_or_email: string;
}

export interface TeamInviteInterface {
  status: "pending" | "accepted" | "rejected";
  created_at: string;
  id: number;
  sender: string;
  team: string;
  receiver: string;
}

export interface TeamLogInterface {
  created_at: string;
  id: number;
  text: string;
}

export interface CreateTeamRequest {
  name: string;
}

export interface UpdateTeamMemberRoleRequest {
  role: string;
}

export type TeamRole = "owner" | "admin" | "user";
export type InviteStatus = "pending" | "accepted" | "rejected";
