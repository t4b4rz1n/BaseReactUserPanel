import { useTranslation } from "react-i18next";
import { Technology } from "../../types/assets.types";
import AssetDrawerTabSection from "./AssetDrawerTabSection";
import { Cpu } from "lucide-react";

const AssetDrawerTechnologiesTab = ({
  technologies,
}: {
  technologies: Technology[];
}) => {
  const fallbackUrl = "/technology-default.svg";
  const { t } = useTranslation("assets");
  return (
    <>
      <AssetDrawerTabSection
        title={t("assetDetails.tabs.Technologies")}
        icon={<Cpu className="w-6 h-6 text-primary" />}
      >
        <div>
          {technologies && technologies.length > 0 && (
            <div className="grid grid-cols-5 gap-x-4 gap-y-6 pt-3">
              {technologies.map((tech) => (
                <div key={tech.id} className="flex flex-col items-center gap-2">
                  <div
                    className="tooltip"
                    data-tip={`${tech.platform.name} ${tech.version || ""}`}
                  >
                    <img
                      src={tech.platform.icon}
                      alt={tech.platform.name}
                      className="w-12 h-12 object-contain transition-transform duration-200 hover:scale-110"
                      onError={(e) => {
                        e.currentTarget.src = fallbackUrl;
                      }}
                    />
                  </div>
                  <span className="font-mono font-semibold text-sm text-center truncate w-full">
                    {tech.platform.name}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </AssetDrawerTabSection>
    </>
  );
};

export default AssetDrawerTechnologiesTab;
