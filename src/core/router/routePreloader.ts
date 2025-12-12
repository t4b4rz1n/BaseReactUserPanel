/**
 * Route preloading utilities for better UX
 * These functions help preload components when users hover over navigation items
 */

// Preload functions for each major route group
export const preloadAuthRoutes = () => {
  import("../../features/auth/pages/LoginPage");
  import("../../features/auth/pages/RegisterPage");
};
