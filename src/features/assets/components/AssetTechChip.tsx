import React from "react";
import { useTranslation } from "react-i18next";
import { Technology } from "../types/assets.types";

export const AssetTechChip: React.FC<{ technologies: Technology[] }> = ({
  technologies,
}) => {
  const { t } = useTranslation("assets");

  if (!technologies || technologies.length === 0) {
    return <span className="text-white/50">--</span>;
  }

  return (
    <div className="flex items-center gap-1.5">
      {technologies.slice(0, 3).map((tech) => (
        <div key={tech.id} className="tooltip" data-tip={tech.platform.name}>
          <img
            src={tech.platform.icon}
            alt={tech.platform.name}
            className="w-5 h-5"
            onError={(e) => {
              e.currentTarget.src = "/technology-default.svg";
            }}
          />
        </div>
      ))}
      {technologies.length > 3 && (
        <div
          className="tooltip"
          data-tip={`+${technologies.length - 3} ${t("techChip.more")}`}
        >
          <span className="text-xs text-white/70 bg-white/10 rounded-full px-2 py-0.5">
            +{technologies.length - 3}
          </span>
        </div>
      )}
    </div>
  );
};
