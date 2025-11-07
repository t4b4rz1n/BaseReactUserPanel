import axios, {
  type AxiosInstance,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from "axios";
import { API_TIMEOUT, getApiUrl } from "./config";

// Create axios instance with default config
const axiosClient: AxiosInstance = axios.create({
  baseURL: getApiUrl(),
  timeout: API_TIMEOUT,
});

// Helper function to get auth token
const AUTH_STORAGE_KEY = "tabarzin_auth";

const getAuthToken = (): string | null => {
  try {
    const authData = JSON.parse(
      localStorage.getItem(AUTH_STORAGE_KEY) || "null"
    );
    if (authData?.isAuthenticated) {
      return `Bearer ${authData.token}`;
    }
    if (authData && !authData.isAuthenticated) {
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
