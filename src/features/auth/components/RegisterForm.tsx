import React, { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  Lock,
  AlertTriangle,
  User,
  Mail,
  CheckCircle2,
  Eye,
  EyeOff,
} from "lucide-react";
import { useRegister } from "../hooks/register.hooks";
import { GitHubLoginButton } from ".";

interface RegisterFormInputs {
  username: string;
  email: string;
  password1: string;
  password2: string;
}

const RegisterForm: React.FC = () => {
  const { t } = useTranslation("auth", { keyPrefix: "signUp" });
  const { t: tCommon } = useTranslation("auth", { keyPrefix: "common" });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [githubError, setGithubError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    watch,
  } = useForm<RegisterFormInputs>();

  const watchedPassword = watch("password1", "");

  const { mutate: registerUser, error, isPending, isSuccess } = useRegister();

  const onSubmit = (data: RegisterFormInputs) => {
    // Clear GitHub error when submitting regular form
    setGithubError(null);
    registerUser({
      username: data.username,
      email: data.email,
      password1: data.password1,
      password2: data.password2,
    });
  };

  const handleGithubError = (error: string) => {
    setGithubError(error);
  };

  const togglePasswordVisibility = () => setShowPassword((prev) => !prev);
  const toggleConfirmPasswordVisibility = () =>
    setShowConfirmPassword((prev) => !prev);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.2, duration: 0.5 }}
      className="space-y-6 text-center max-w-sm mx-auto"
    >
      <div className="space-y-4">
        <GitHubLoginButton
          loading={isPending || isSubmitting}
          onError={handleGithubError}
          context="signUp"
        />

        <div className="flex items-center gap-4">
          <div className="h-px bg-white/10 flex-1" />
          <span className="text-white/40 text-sm">{tCommon("or")}</span>
          <div className="h-px bg-white/10 flex-1" />
        </div>
      </div>

      {/* Success Message */}
      {isSuccess && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/5 border border-white/10 rounded-full p-3 flex items-center justify-center"
        >
          <CheckCircle2 size={18} className="text-white mr-2" />
          <p className="text-sm text-white/70">
            {t("success.registrationSuccess")}{" "}
            <Link to="/auth/sign-in" className="text-white underline">
              {t("signInLink")}
            </Link>
          </p>
        </motion.div>
      )}

      {/* Unified Error Display */}
      {(githubError || error) && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-red-500/10 border border-red-500/20 rounded-full p-3 flex items-center justify-center"
        >
          <AlertTriangle size={18} className="text-red-400 mr-2" />
          <p className="text-sm text-red-300">
            {githubError || error?.message}
          </p>
        </motion.div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="relative backdrop-blur-[2px]">
          <div className="flex items-center bg-white/5 border border-white/10 rounded-full py-3 px-4 focus-within:border-white/30 transition-colors">
            <User size={18} className="text-white/40 flex-shrink-0" />
            <input
              type="text"
              {...register("username", {
                required: t("validation.usernameRequired"),
                minLength: {
                  value: 3,
                  message: t("validation.usernameMinLength"),
                },
              })}
              className="flex-1 bg-transparent text-white text-center placeholder-white/40 focus:outline-none mx-3"
              placeholder={t("usernamePlaceholder")}
              disabled={isPending}
              onFocus={() => setGithubError(null)}
            />
          </div>
          {errors.username && (
            <p className="text-red-300 text-xs mt-2 text-left pl-4">
              {errors.username.message}
            </p>
          )}
        </div>

        <div className="relative backdrop-blur-[2px]">
          <div className="flex items-center bg-white/5 border border-white/10 rounded-full py-3 px-4 focus-within:border-white/30 transition-colors">
            <Mail size={18} className="text-white/40 flex-shrink-0" />
            <input
              type="email"
              {...register("email", {
                required: t("validation.emailRequired"),
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: t("validation.emailInvalid"),
                },
              })}
              className="flex-1 bg-transparent text-white text-center placeholder-white/40 focus:outline-none mx-3"
              placeholder={t("emailPlaceholder")}
              disabled={isPending}
            />
          </div>
          {errors.email && (
            <p className="text-red-300 text-xs mt-2 text-left pl-4">
              {errors.email.message}
            </p>
          )}
        </div>

        <div className="relative backdrop-blur-[2px]">
          <div className="flex items-center bg-white/5 border border-white/10 rounded-full py-3 px-4 focus-within:border-white/30 transition-colors">
            <Lock size={18} className="text-white/40 flex-shrink-0" />
            <input
              type={showPassword ? "text" : "password"}
              {...register("password1", {
                required: t("validation.passwordRequired"),
                minLength: {
                  value: 6,
                  message: t("validation.passwordMinLength"),
                },
              })}
              className="flex-1 bg-transparent text-white text-center placeholder-white/40 focus:outline-none mx-3"
              placeholder={t("passwordPlaceholder")}
              disabled={isPending}
            />
            <button
              type="button"
              onClick={togglePasswordVisibility}
              className="text-white/40 hover:text-white/60 transition-colors flex-shrink-0"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          {errors.password1 && (
            <p className="text-red-300 text-xs mt-2 text-left pl-4">
              {errors.password1.message}
            </p>
          )}
        </div>

        <div className="relative backdrop-blur-[2px]">
          <div className="flex items-center bg-white/5 border border-white/10 rounded-full py-3 px-4 focus-within:border-white/30 transition-colors">
            <Lock size={18} className="text-white/40 flex-shrink-0" />
            <input
              type={showConfirmPassword ? "text" : "password"}
              {...register("password2", {
                required: t("validation.confirmPasswordRequired"),
                validate: (value) =>
                  value === watchedPassword ||
                  t("validation.passwordsMustMatch"),
              })}
              className="flex-1 bg-transparent text-white text-center placeholder-white/40 focus:outline-none mx-3"
              placeholder={t("confirmPasswordPlaceholder")}
              disabled={isPending}
            />
            <button
              type="button"
              onClick={toggleConfirmPasswordVisibility}
              className="text-white/40 hover:text-white/60 transition-colors flex-shrink-0"
            >
              {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          {errors.password2 && (
            <p className="text-red-300 text-xs mt-2 text-left pl-4">
              {errors.password2.message}
            </p>
          )}
        </div>

        <motion.button
          type="submit"
          disabled={isSubmitting || isPending}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full rounded-full bg-white text-black font-medium py-3 hover:bg-white/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center"
        >
          {isSubmitting || isPending ? (
            <svg
              className="animate-spin h-5 w-5 text-black"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
          ) : (
            t("signUpButton")
          )}
        </motion.button>
      </form>

      <p className="text-xs text-white/40">
        {t("signInText")}{" "}
        <Link
          to="/auth/sign-in"
          className="underline text-white/40 hover:text-white/60 transition-colors"
        >
          {t("signInLink")}
        </Link>
      </p>
    </motion.div>
  );
};

export default RegisterForm;
