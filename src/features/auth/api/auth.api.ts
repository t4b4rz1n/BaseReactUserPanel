import {
  GitHubGetEndpointResponse,
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  type User,
} from "../types/auth.types";
import { ApiService } from "../../../core/api/apiService";
const RESOURCE = "auth";

const AUTH_API_ENDPOINTS = {
  LOGIN: `${RESOURCE}/login/`,
  REGISTER: `${RESOURCE}/register/`,
  GITHUB_ENDPOINT: `${RESOURCE}/github/get-endpoint/`,
  VERIFY_TOKEN: `/token/verify/`,
};

export type UpdateUserProfileRespone = { user: User };

export const useAuthApi = () => {
  const loginRequest = async (data: LoginRequest): Promise<LoginResponse> => {
    try {
      const response = await ApiService.post<LoginResponse>(
        AUTH_API_ENDPOINTS.LOGIN,
        data
      );

      return response.data;
    } catch (error) {
      if (error && typeof error === "object" && "message" in error) {
        throw new Error(error.message as string);
      } else if (error instanceof Error) {
        throw error;
      } else {
        throw new Error("Invalid credentials. Please try again.");
      }
    }
  };

  const registerRequest = async (data: RegisterRequest): Promise<null> => {
    try {
      await ApiService.post(AUTH_API_ENDPOINTS.REGISTER, data);

      return null;
    } catch (error) {
      if (error && typeof error === "object" && "message" in error) {
        throw new Error(error.message as string);
      } else if (error instanceof Error) {
        throw error;
      } else {
        throw new Error("Registration failed. Please try again.");
      }
    }
  };

  const verifyToken = async (token: string): Promise<boolean> => {
    try {
      await ApiService.post(AUTH_API_ENDPOINTS.VERIFY_TOKEN, {
        token,
      });
      return true;
    } catch (error) {
      return false;
    }
  };

  const getGithubEndpoint = async (): Promise<GitHubGetEndpointResponse> => {
    try {
      const response = await ApiService.get<GitHubGetEndpointResponse>(
        AUTH_API_ENDPOINTS.GITHUB_ENDPOINT
      );
      return response.data;
    } catch (error) {
      throw new Error("Failed to get GitHub login URL");
    }
  };

  return {
    loginRequest,
    registerRequest,
    verifyToken,
    getGithubEndpoint,
  };
};
