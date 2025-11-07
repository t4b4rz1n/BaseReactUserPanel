import { Cpu, Loader2, Search } from "lucide-react";
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { useTechnologies } from "../hooks/useTechnologies";
import TechnologyRow from "./TechnologyRow";
import Input from "../../../components/Input"; // Import Input component

export const TechnologiesList: React.FC = () => {
  const { t } = useTranslation("assets");
  const [searchTerm, setSearchTerm] = useState(""); // State for search term
  const { data: technologies, isLoading } = useTechnologies(
    undefined, // No assetId for the global list
    searchTerm // Pass search term to the hook
  );
  const [openRowId, setOpenRowId] = useState<number | null>(null);

  const handleRowToggle = (id: number) => {
    setOpenRowId((prevId) => (prevId === id ? null : id));
  };

  return (
    <div className="space-y-4">
      <Input
        type="text"
        placeholder={t("technologies.searchPlaceholder")}
        className="w-full"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        icon={<Search size={20} />}
      />

      {isLoading && (
        <div className="flex justify-center items-center h-64">
          <Loader2 className="animate-spin text-primary" size={40} />
        </div>
      )}

      {!isLoading &&
        (!Array.isArray(technologies) || technologies.length === 0) && (
          <div className="flex flex-col items-center justify-center text-center text-white/60 p-12 bg-white/5 rounded-xl">
            <Cpu size={48} className="mb-4 text-primary/50" />
            <h3 className="text-lg font-semibold">
              {t("technologiesList.noTechnologiesFound")}
            </h3>
            <p className="text-sm">
              {t("technologiesList.noTechnologiesDetected")}
            </p>
          </div>
        )}

      {!isLoading && technologies && technologies.length > 0 && (
        <div className="space-y-2">
          {technologies.map((tech) => (
            <TechnologyRow
              key={tech.id}
              technology={tech}
              isOpen={openRowId === tech.id}
              onToggle={() => handleRowToggle(tech.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
};
