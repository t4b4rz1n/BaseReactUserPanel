import React from "react";
import { useTranslation } from "react-i18next";
import { useVerifyPurchase } from "../hooks/useVerifyPurchase";
import { CallbackStatus } from "../components/CallbackStatus";
import {
  LicenseIcon,
  LicenseIconAnimation,
} from "../components/icon-animations";
import { useDocumentTitle } from "../../../hooks/useDocumentTitle";

const VerifyPurchaseLicensesPage: React.FC = () => {
  const { t } = useTranslation("callbacks");
  useDocumentTitle(t("license.documentTitle"));
  const { error, isError, isSuccess, isLoading } = useVerifyPurchase();

  const getStatusProps = () => {
    if (isLoading) {
      return {
        title: t("license.loadingTitle"),
        message: t("license.loadingMessage"),
        isError: false,
        isLoading: true,
      };
    }
    if (isError) {
      return {
        title: t("common.errorTitle"),
        message: error?.message || t("common.errorMessage"),
        isError: true,
      };
    }
    if (isSuccess) {
      return {
        title: t("license.successTitle"),
        message: t("license.successMessage"),
        isError: false,
        buttonLink: "/settings/billing",
        buttonText: t("common.backToBilling"),
      };
    }
    return {
      title: t("license.loadingTitle"),
      message: t("license.loadingMessage"),
      isError: false,
      isLoading: true,
    };
  };

  const statusProps = getStatusProps();

  return (
    <CallbackStatus
      IconComponent={isSuccess ? LicenseIconAnimation : LicenseIcon}
      {...statusProps}
    />
  );
};

export default VerifyPurchaseLicensesPage;
