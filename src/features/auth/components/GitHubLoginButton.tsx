import React from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { useGithubLogin } from "../hooks/github.hooks";

interface GitHubLoginButtonProps {
  loading?: boolean;
  className?: string;
  onError?: (error: string) => void;
  context?: "signIn" | "signUp";
}

const GitHubLoginButton: React.FC<GitHubLoginButtonProps> = ({
  loading = false,
  className = "",
  onError,
  context = "signUp",
}) => {
  const { t: tCommon } = useTranslation("auth", { keyPrefix: "common" });
  const { t } = useTranslation("auth", { keyPrefix: context });
  const { mutate: loginWithGithub, isPending } = useGithubLogin();

  const handleOnClick = async () => {
    try {
      loginWithGithub(undefined, {
        onError: (error) => {
          const errorMessage =
            error instanceof Error
              ? error.message
              : t("errors.githubLoginFailed");
          if (onError) {
            onError(errorMessage);
          }
        },
      });
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : t("errors.githubLoginFailed");
      if (onError) {
        onError(errorMessage);
      }
    }
  };

  const isLoading = loading || isPending;

  return (
    <motion.button
      onClick={handleOnClick}
      disabled={isLoading}
      className={`backdrop-blur-[2px] w-full flex items-center justify-center gap-3 bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-full py-3 px-4 transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
      whileHover={{ scale: isLoading ? 1 : 1.02 }}
      whileTap={{ scale: isLoading ? 1 : 0.98 }}
      transition={{ duration: 0.2 }}
    >
      {isLoading ? (
        <motion.div
          className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        />
      ) : (
        <GitHubIcon className="w-5 h-5" />
      )}
      <span>{isLoading ? tCommon("redirecting") : t("githubMethod")}</span>
    </motion.button>
  );
};

const GitHubIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    className={className}
    fill="currentColor"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
  </svg>
);
export default GitHubLoginButton;
