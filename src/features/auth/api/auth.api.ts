import { ApiService } from "../../../core/api/apiService";
import { getErrorMessage } from "../../../core/utils/errorHandler";
import {
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  type User,
} from "../types/auth.types";

const RESOURCE = "auth";

const AUTH_API_ENDPOINTS = {
  LOGIN: `${RESOURCE}/login/`,
  REGISTER: `${RESOURCE}/register/`,
  VERIFY_TOKEN: `/token/verify/`,
};

export type UpdateUserProfileResponse = { user: User };

export const loginRequest = async (
  data: LoginRequest
): Promise<LoginResponse> => {
  try {
    const response = await ApiService.post<LoginResponse>(
      AUTH_API_ENDPOINTS.LOGIN,
      data
    );
    return response.data;
  } catch (error) {
    throw new Error(
      getErrorMessage(error, "Login failed. Please check your credentials.")
    );
  }
};

export const registerRequest = async (data: RegisterRequest): Promise<null> => {
  try {
    await ApiService.post(AUTH_API_ENDPOINTS.REGISTER, data);
    return null;
  } catch (error) {
    throw new Error(
      getErrorMessage(error, "Registration failed. Please try again later.")
    );
  }
};

export const verifyToken = async (token: string): Promise<boolean> => {
  try {
    await ApiService.post(AUTH_API_ENDPOINTS.VERIFY_TOKEN, { token });
    return true;
  } catch (error) {
    return false;
  }
};
