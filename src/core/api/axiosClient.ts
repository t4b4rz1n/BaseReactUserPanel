import axios, {
  type AxiosInstance,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from "axios";
import { API_TIMEOUT, getApiUrl } from "./config";
import { AUTH_STORAGE_KEY } from "../config/constants";

// Create axios instance with default config
const axiosClient: AxiosInstance = axios.create({
  baseURL: getApiUrl(),
  timeout: API_TIMEOUT,
});

const getAuthToken = (): string | null => {
  try {
    const stored = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!stored) return null;
    const authData = JSON.parse(stored);
    const state = authData?.state;
    if (state?.isAuthenticated && state?.access) {
      return `Bearer ${state.access}`;
    }
    if (state && !state.isAuthenticated) {
      localStorage.removeItem(AUTH_STORAGE_KEY);
    }
  } catch (e) {
    console.error("Error parsing user data", e);
    localStorage.removeItem(AUTH_STORAGE_KEY);
  }
  return null;
};

// Request interceptor
axiosClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // Add authorization header
    const token = getAuthToken();
    if (token) {
      config.headers.set("Authorization", token);
    }

    // Add language header
    config.headers.set("Accept-Language", "en");

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
axiosClient.interceptors.response.use(
  (response: AxiosResponse) => {
    // Handle successful responses
    return response;
  },
  (error) => {
    // Handle 401 unauthorized errors
    if (error?.response?.status === 401) {
      localStorage.removeItem(AUTH_STORAGE_KEY);
      sessionStorage.removeItem(AUTH_STORAGE_KEY);

      if (window.location.pathname !== "/auth/sign-in") {
        window.location.href = "/auth/sign-in";
      }
    }

    // Handle other errors
    if (error?.response?.data) {
      return Promise.reject(error.response.data);
    }

    if (error instanceof Error) {
      return Promise.reject({
        message: error.message,
        data: {},
        status: false,
      });
    }

    return Promise.reject({
      message: "An unknown error occurred",
      data: {},
      status: false,
    });
  }
);

export default axiosClient;
