import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CreditCard,
  Package,
  Users,
  Scan,
  Building,
  CheckCircle,
  X,
  Plus,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { useBilling } from "../hooks/useBilling";
import {
  LicenseInterface,
  PaymentMethod,
  UsageMetrics,
} from "../types/settings.types";

interface LicensePurchaseDialogProps {
  license: LicenseInterface | null;
  open: boolean;
  onClose: () => void;
  onPurchase: (licenseId: number, method: PaymentMethod) => void;
  isLoading: boolean;
}

const LicensePurchaseDialog: React.FC<LicensePurchaseDialogProps> = ({
  license,
  open,
  onClose,
  onPurchase,
  isLoading,
}) => {
  const { t, i18n } = useTranslation("settings");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("zarinpal");

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString(
      i18n.language === "fa" ? "fa-IR" : "en-US",
      {
        year: "numeric",
        month: "long",
        day: "numeric",
      }
    );
  };

  const getPrice = () => {
    if (!license) return "";
    return i18n.language === "fa"
      ? `${license.rial_price} تومان`
      : `$${license.dollar_price}`;
  };

  const handlePurchase = () => {
    if (license) {
      onPurchase(license.id, paymentMethod);
    }
  };

  if (!license) return null;

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative bg-[#09090b] border border-white/10 rounded-xl p-6 w-full max-w-lg mx-4"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-white">
                {t("settings.billing.purchaseTitle")}
              </h3>
              <button
                onClick={onClose}
                className="text-white/60 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4">
              <div className="bg-white/5 border border-white/10 rounded-xl p-4">
                <h4 className="text-lg font-medium text-white mb-2">
                  {license.title}
                </h4>
                <p className="text-white/60 text-sm mb-3">
                  {license.description}
                </p>
                <div className="text-2xl font-bold text-white">
                  {getPrice()}
                </div>
                <p className="text-white/60 text-sm">
                  {t("settings.billing.validUntil")}:{" "}
                  {formatDate(license.valid_to)}
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-white/80 mb-3">
                  {t("settings.billing.selectPayment")}:
                </label>
                <div className="space-y-2">
                  <label className="flex items-center gap-3 p-3 border border-white/10 rounded-xl cursor-pointer hover:bg-white/5 transition-colors">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="zarinpal"
                      checked={paymentMethod === "zarinpal"}
                      onChange={(e) =>
                        setPaymentMethod(e.target.value as PaymentMethod)
                      }
                      className="w-4 h-4 text-white bg-transparent border-white/30 focus:ring-white/50"
                    />
                    <div>
                      <div className="text-white font-medium">
                        {t("settings.billing.zarinpal")}
                      </div>
                      <div className="text-white/60 text-sm">
                        {t("settings.billing.zarinpalDesc")}
                      </div>
                    </div>
                  </label>
                  <label className="flex items-center gap-3 p-3 border border-white/10 rounded-xl cursor-pointer hover:bg-white/5 transition-colors">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="nowpayments"
                      checked={paymentMethod === "nowpayments"}
                      onChange={(e) =>
                        setPaymentMethod(e.target.value as PaymentMethod)
                      }
                      className="w-4 h-4 text-white bg-transparent border-white/30 focus:ring-white/50"
                    />
                    <div>
                      <div className="text-white font-medium">
                        {t("settings.billing.bitcoin")}
                      </div>
                      <div className="text-white/60 text-sm">
                        {t("settings.billing.bitcoinDesc")}
                      </div>
                    </div>
                  </label>
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 bg-white/10 text-white px-4 py-3 rounded-xl font-medium hover:bg-white/20 transition-colors"
                >
                  {t("settings.billing.cancel")}
                </button>
                <motion.button
                  onClick={handlePurchase}
                  disabled={isLoading}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex-1 bg-white text-black px-4 py-3 rounded-xl font-medium hover:bg-white/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isLoading ? (
                    <>
                      <svg
                        className="animate-spin h-4 w-4"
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
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                      </svg>
                      {t("settings.billing.processing")}...
                    </>
                  ) : (
                    <>
                      <CreditCard size={16} />
                      {t("settings.billing.purchase")}
                    </>
                  )}
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const UsageMetricCard: React.FC<{ label: string; metrics: UsageMetrics }> = ({
  label,
  metrics,
}) => {
  const percentage = (metrics.used / metrics.total) * 100;

  return (
    <div className="bg-white/5 border border-white/10 rounded-xl p-4">
      <div className="flex items-center justify-between mb-2">
        <span className="text-white/80 text-sm font-medium">{label}</span>
        <span className="text-white text-sm">
          {metrics.used} / {metrics.total}
        </span>
      </div>
      <div className="w-full bg-white/10 rounded-full h-2">
        <div
          className="bg-white rounded-full h-2 transition-all duration-300"
          style={{ width: `${Math.min(percentage, 100)}%` }}
        />
      </div>
      <div className="text-white/60 text-xs mt-1">
        {percentage.toFixed(0)}% used
      </div>
    </div>
  );
};

const LicenseCard: React.FC<{
  license: LicenseInterface;
  onPurchase: (license: LicenseInterface) => void;
}> = ({ license, onPurchase }) => {
  const { t, i18n } = useTranslation("settings");

  const getPrice = () => {
    return i18n.language === "fa"
      ? `${license.rial_price} تومان`
      : `$${license.dollar_price}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      className="bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur-sm hover:border-white/20 transition-all cursor-pointer"
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-white mb-2">
            {license.title}
          </h3>
          <p className="text-white/60 text-sm">{license.description}</p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-white">{getPrice()}</div>
          <div className="text-white/60 text-xs">
            {t("settings.billing.perLicense")}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-3 mb-4">
        <div className="text-center">
          <div className="p-2 bg-white/10 rounded-lg mb-1 flex items-center justify-center">
            <Scan size={16} className="text-white/80" />
          </div>
          <div className="text-white text-sm font-medium">
            {license.scan_limit}
          </div>
          <div className="text-white/60 text-xs">
            {t("settings.billing.scans")}
          </div>
        </div>
        <div className="text-center">
          <div className="p-2 bg-white/10 rounded-lg mb-1 flex items-center justify-center">
            <Users size={16} className="text-white/80" />
          </div>
          <div className="text-white text-sm font-medium">
            {license.team_member_limit}
          </div>
          <div className="text-white/60 text-xs">
            {t("settings.billing.members")}
          </div>
        </div>
        <div className="text-center">
          <div className="p-2 bg-white/10 rounded-lg mb-1 flex items-center justify-center">
            <Package size={16} className="text-white/80" />
          </div>
          <div className="text-white text-sm font-medium">
            {license.asset_limit}
          </div>
          <div className="text-white/60 text-xs">
            {t("settings.billing.assets")}
          </div>
        </div>
        <div className="text-center">
          <div className="p-2 bg-white/10 rounded-lg mb-1 flex items-center justify-center">
            <Building size={16} className="text-white/80" />
          </div>
          <div className="text-white text-sm font-medium">
            {license.team_limit}
          </div>
          <div className="text-white/60 text-xs">
            {t("settings.billing.teams")}
          </div>
        </div>
      </div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => onPurchase(license)}
        className="w-full bg-white text-black px-4 py-3 rounded-xl font-medium hover:bg-white/90 transition-colors flex items-center justify-center gap-2"
      >
        <Plus size={16} />
        {t("settings.billing.getLicense")} {getPrice()}
      </motion.button>
    </motion.div>
  );
};

const BillingSettings: React.FC = () => {
  const { t, i18n } = useTranslation("settings");
  const [selectedLicense, setSelectedLicense] =
    useState<LicenseInterface | null>(null);
  const [purchaseDialogOpen, setPurchaseDialogOpen] = useState(false);

  const {
    licenses,
    activeLicense,
    isLoadingLicenses,
    isLoadingActiveLicense,
    purchaseLicense,
    isPurchasing,
  } = useBilling();

  const handlePurchaseLicense = (license: LicenseInterface) => {
    setSelectedLicense(license);
    setPurchaseDialogOpen(true);
  };

  const handleConfirmPurchase = (licenseId: number, method: PaymentMethod) => {
    purchaseLicense({ license_id: licenseId, method });
  };

  const getUsageMetrics = () => {
    if (!activeLicense) return null;
    return {
      scans: {
        used: activeLicense.license.scan_limit - activeLicense.scan_limit,
        total: activeLicense.license.scan_limit,
      },
      teamMembers: {
        used:
          activeLicense.license.team_member_limit -
          activeLicense.team_member_limit,
        total: activeLicense.license.team_member_limit,
      },
      teams: {
        used: activeLicense.license.team_limit - activeLicense.team_limit,
        total: activeLicense.license.team_limit,
      },
      assets: {
        used: activeLicense.license.asset_limit - activeLicense.asset_limit,
        total: activeLicense.license.asset_limit,
      },
    };
  };

  const usageMetrics = getUsageMetrics();

  if (isLoadingLicenses && isLoadingActiveLicense) {
    return (
      <div className="flex justify-center py-12">
        <svg
          className="animate-spin h-8 w-8 text-white/60"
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
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 714 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full space-y-8"
    >
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.5 }}
        className="flex items-center gap-3"
      >
        <CreditCard size={24} className="text-white/80" />
        <h2 className="text-xl font-semibold text-white">
          {t("settings.billing.title")}
        </h2>
      </motion.div>

      <div className="space-y-8">
        {activeLicense && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="space-y-6"
          >
            <h3 className="text-lg font-semibold text-white">
              {t("settings.billing.activeLicense")}
            </h3>
            <div className="bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur-sm">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h4 className="text-lg font-semibold text-white mb-2">
                    {activeLicense.license.title}
                  </h4>
                  <p className="text-white/60">
                    {activeLicense.license.description}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 bg-green-500/20 text-green-300 border border-green-500/30 rounded-full text-sm font-medium flex items-center gap-1">
                    <CheckCircle size={14} />
                    {t("settings.billing.statusActive")}
                  </span>
                  <span className="px-3 py-1 bg-blue-500/20 text-blue-300 border border-blue-500/30 rounded-full text-sm font-medium">
                    {t("settings.billing.validUntil")}{" "}
                    {new Date(activeLicense.valid_to).toLocaleDateString(
                      i18n.language === "fa" ? "fa-IR" : "en-US"
                    )}
                  </span>
                </div>
              </div>
              {usageMetrics && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <UsageMetricCard
                    label={t("settings.billing.scansUsed")}
                    metrics={usageMetrics.scans}
                  />
                  <UsageMetricCard
                    label={t("settings.billing.teamMembers")}
                    metrics={usageMetrics.teamMembers}
                  />
                  <UsageMetricCard
                    label={t("settings.billing.teams")}
                    metrics={usageMetrics.teams}
                  />
                  <UsageMetricCard
                    label={t("settings.billing.assets")}
                    metrics={usageMetrics.assets}
                  />
                </div>
              )}
            </div>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="space-y-6"
        >
          <h3 className="text-lg font-semibold text-white">
            {t("settings.billing.availableLicenses")}
          </h3>
          {isLoadingLicenses ? (
            <div className="flex justify-center py-8">
              <svg
                className="animate-spin h-6 w-6 text-white/60"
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
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 714 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
            </div>
          ) : licenses && licenses.results.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {licenses.results.map((license, index) => (
                <motion.div
                  key={license.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * (index + 4), duration: 0.5 }}
                >
                  <LicenseCard
                    license={license}
                    onPurchase={handlePurchaseLicense}
                  />
                </motion.div>
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white/5 border border-white/10 rounded-xl p-12 text-center backdrop-blur-sm"
            >
              <Package size={48} className="text-white/40 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-white mb-2">
                {t("settings.billing.noLicenses")}
              </h3>
              <p className="text-white/60">
                {t("settings.billing.noLicensesDesc")}
              </p>
            </motion.div>
          )}
        </motion.div>
      </div>

      <LicensePurchaseDialog
        license={selectedLicense}
        open={purchaseDialogOpen}
        onClose={() => {
          setPurchaseDialogOpen(false);
          setSelectedLicense(null);
        }}
        onPurchase={handleConfirmPurchase}
        isLoading={isPurchasing}
      />
    </motion.div>
  );
};

export default BillingSettings;
