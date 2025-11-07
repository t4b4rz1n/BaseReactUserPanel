import React from "react";
import { useTranslation } from "react-i18next";
import { useDocumentTitle } from "../../../hooks/useDocumentTitle";
import { CallbackStatus } from "../components/CallbackStatus";
import { VerifyTokenAnimation } from "../components/VerifyTokenAnimation";
import { useVerifyAccessToken } from "../hooks/useVerifyAccessToken";

const VerifyAccessTokenPage: React.FC = () => {
  const { t } = useTranslation("callbacks", { keyPrefix: "verifyToken" });
  useDocumentTitle(t("documentTitle"));

  useVerifyAccessToken();

  return (
    <CallbackStatus
      IconComponent={VerifyTokenAnimation}
      title={t("title")}
      message={t("subtitle")}
      isError={false}
      isLoading={true}
    />
  );
};

export default VerifyAccessTokenPage;
