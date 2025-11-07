import { useQuery } from "@tanstack/react-query";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronRight,
  File as FileIcon,
  Folder as FolderIcon,
  Loader2,
  AlertCircle,
  RefreshCw,
} from "lucide-react";
import React, { useState } from "react";
import { templatesApi } from "../api/templates.api";
import { MyTemplate, SubfolderInfo } from "../types/templates.types";
import { useTemplatesStore } from "../store/templates.store";
import { useTemplatesRouting } from "../hooks/useTemplatesRouting";
import { useAlert } from "../../../components/CustomizedSnackbar";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";

interface FolderAccordionProps {
  name: string;
  path: string;
  count: number;
}

export const FolderAccordion: React.FC<FolderAccordionProps> = ({
  name,
  path,
  count,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const { activeTemplateId, setActiveTemplateId, addTab } = useTemplatesStore();
  const { navigateToTemplate } = useTemplatesRouting();
  const { setSnackbar } = useAlert();
  const { t } = useTranslation("templates");

  const { data: children, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["folderContent", path],
    queryFn: () => templatesApi.getFolderContent(path),
    enabled: isOpen,
    select: (res) => res.data,
    staleTime: 5 * 60 * 1000,
    retry: 2,
    retryDelay: 1000,
  });

  const handleRetry = () => {
    refetch();
  };

  useEffect(() => {
    if (isError && error) {
      setSnackbar({
        open: true,
        message: t("templates.errors.folderLoadError", { folderName: name }),
        severity: "error",
      });
    }
  }, [isError, error, setSnackbar, name, t]);

  const handleTemplateClick = (id: string, templateName: string) => {
    // add new tab
    addTab({
      id,
      name: templateName
    });
    
    setActiveTemplateId(id);
    navigateToTemplate(id);
  };

  return (
    <div className="ltr:ml-2 rtl:mr-2 my-1">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center gap-2 p-2 rounded-md hover:bg-white/5 transition-colors text-white/80"
      >
        <motion.div animate={{ rotate: isOpen ? 90 : 0 }}>
          <ChevronRight size={14} className="rtl:rotate-180" />
        </motion.div>
        <FolderIcon size={16} className="text-sky-400" />
        <span className="text-sm font-medium flex-1 text-left rtl:text-right truncate">
          {name}
        </span>
        {count > 0 && (
          <span className="badge badge-sm badge-ghost">{count}</span>
        )}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="ltr:pl-5 rtl:pr-5 ltr:border-l-2 rtl:border-r-2 border-white/10 ltr:ml-3.5 rtl:mr-3.5 mt-1 space-y-1 overflow-hidden"
          >
            {isLoading ? (
              <div className="flex items-center justify-center p-2">
                <Loader2 className="animate-spin" size={16} />
              </div>
            ) : isError ? (
              <div className="flex items-center justify-between p-2 text-red-400 text-sm">
                <div className="flex items-center gap-2">
                  <AlertCircle size={16} />
                  <span>{t("templates.errors.loadingError")}</span>
                </div>
                <button
                  onClick={handleRetry}
                  className="flex items-center gap-1 px-2 py-1 rounded text-xs hover:bg-red-400/10 transition-colors"
                  title={t("templates.errors.retry")}
                >
                  <RefreshCw size={12} />
                  <span>{t("templates.errors.retry")}</span>
                </button>
              </div>
            ) : (
              <>
                {children?.subfolders &&
                  Object.entries(children.subfolders).map(
                    ([subName, subData]: [string, SubfolderInfo]) => {
                      const folderPath =
                        subData.path || subData.base_path || "";
                      return (
                        <FolderAccordion
                          key={folderPath}
                          name={subName}
                          path={folderPath}
                          count={subData.count}
                        />
                      );
                    }
                  )}
                {children?.templates.map((template: MyTemplate) => (
                  <motion.button
                    key={template.id}
                    onClick={() => handleTemplateClick(String(template.id), template.name)}
                    className={`w-full text-left rtl:text-right flex items-center gap-2 px-2 py-1.5 ml-2 my-1 rounded-md text-sm transition-colors ${
                      activeTemplateId === String(template.id)
                        ? "bg-sky-500/20 text-sky-300"
                        : "text-white/70 hover:bg-white/5 hover:text-white"
                    }`}
                    whileHover={{ x: 3 }}
                  >
                    <FileIcon size={14} />{" "}
                    <span className="truncate">{template.name}</span>
                  </motion.button>
                ))}
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
