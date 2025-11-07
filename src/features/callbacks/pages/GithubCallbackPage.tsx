import React from "react";
import { useTranslation } from "react-i18next";
import { useGithubCallback } from "../hooks/useGithubCallback";
import { CallbackStatus } from "../components/CallbackStatus";
import { GithubIcon } from "../components/icon-animations";
import { useDocumentTitle } from "../../../hooks/useDocumentTitle";

const GithubCallbackPage: React.FC = () => {
  const { t } = useTranslation("callbacks");
  useDocumentTitle(t("github.documentTitle"));
  const { error, isError } = useGithubCallback();

  return (
    <CallbackStatus
      IconComponent={GithubIcon}
      title={isError ? t("common.errorTitle") : t("github.title")}
      message={
        isError
          ? error?.message || t("common.errorMessage")
          : t("github.subtitle")
      }
      isError={isError}
      buttonLink="/auth/sign-in"
      buttonText={t("common.backToLogin")}
    />
  );
};

export default GithubCallbackPage;
