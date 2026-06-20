import { create } from "zustand";

export interface SnackbarState {
  open?: boolean;
  message?: string;
  severity?: "success" | "error" | "warning" | "info";
  loading?: boolean;
}

export interface Alert {
  snackbar: SnackbarState;
  setSnackbar: (state: SnackbarState) => void;
}

export const useAlert = create<Alert>((set) => ({
  snackbar: {
    open: false,
    message: "",
    severity: "success",
    loading: false,
  },
  setSnackbar: (snackbar) =>
    set((state) => ({ snackbar: { ...state.snackbar, ...snackbar } })),
}));
