import { motion } from "framer-motion";
import { Crown, Loader2, Star } from "lucide-react";
import React from "react";
import { useTranslation } from "react-i18next";
import { useBilling } from "../../settings/hooks/useBilling";

interface SubscriptionLevelProps {
  hasInfo?: boolean;
}

const SubscriptionLevel: React.FC<SubscriptionLevelProps> = ({ hasInfo }) => {
  const { t } = useTranslation("layout");
  const { activeLicense, isLoading: isLoadingActiveLicense } = useBilling();

  const levelStyles: { [key: string]: any } = {
    default: {
      icon: Star,
      label: t("SubscriptionLevel.freePlan"),
      iconColor: "text-gray-500",
      bgColor: "bg-gray-500/10",
      textColor: "text-gray-400",
    },
    Pro: {
      icon: Star,
      label: t("SubscriptionLevel.proTier"),
      iconColor: "text-primary",
      bgColor: "bg-primary/10",
      textColor: "text-primary",
    },
    Enterprise: {
      icon: Crown,
      label: t("SubscriptionLevel.enterprise"),
      iconColor: "text-amber-400",
      bgColor: "bg-amber-400/10",
      textColor: "text-amber-400",
    },
  };

  if (isLoadingActiveLicense) {
    return <Loader2 className="h-4 w-4 animate-spin text-white/50" />;
  }

  const currentLevelKey = activeLicense?.license?.title || "default";
  const currentStyle = levelStyles[currentLevelKey] || levelStyles.default;
  const Icon = currentStyle.icon;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className={`flex items-center gap-1.5 rounded-full px-2 py-1 text-xs font-medium ${currentStyle.bgColor}`}
      title={currentStyle.label}
    >
      <Icon className={`h-3.5 w-3.5 ${currentStyle.iconColor}`} />
      {hasInfo && (
        <span className={`${currentStyle.textColor}`}>
          {currentStyle.label}
        </span>
      )}
    </motion.div>
  );
};

export default SubscriptionLevel;
