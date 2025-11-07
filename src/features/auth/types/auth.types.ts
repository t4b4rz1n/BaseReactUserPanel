export interface User {
  id: string;
  username: string;
  date_joined: string;
  email: string;
  first_name: string;
  is_active: boolean;
  is_staff: boolean;
  is_superuser: boolean;
  last_login: string;
  last_name: string;
  profile_image: null | string;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  user: User;
  access: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password1: string;
  password2: string;
}

export interface GitHubGetEndpointResponse {
  url: string;
}
