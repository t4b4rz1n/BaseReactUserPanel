import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  File as FileIcon,
  Filter,
  Folder as FolderIcon,
  Home,
  Loader2,
  Search,
  Tags,
  Trash2,
  UploadCloud,
  X,
  FilePlus,
  Copy,
} from "lucide-react";
import React, { useEffect, useState, useRef } from "react";
import { useTranslation } from "react-i18next";
import { useQueryClient } from "@tanstack/react-query";
import { load, dump } from "js-yaml";

import Button from "../../../components/Button";
import Input from "../../../components/Input";
import Pagination from "../../../components/Pagination";
import { useDebounce } from "../../../hooks/useDebounce";
import { useTemplates } from "../hooks/useTemplates";
import { useTemplatesRouting } from "../hooks/useTemplatesRouting";
import { useTemplatesStore } from "../store/templates.store";
import { MyTemplate, SubfolderInfo } from "../types/templates.types";
import { FolderAccordion } from "./FolderAccordion";
import { useEditorState } from "../hooks/useEditorState";
import { useAlert } from "../../../components/CustomizedSnackbar";

interface TemplateSidebarProps {
  width: number;
  onDeleteClick: (template: MyTemplate) => void;
}

const SectionWrapper: React.FC<{
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  defaultOpen?: boolean;
}> = ({ title, icon, children, defaultOpen = false }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  return (
    <div className="py-2">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full px-2 py-1.5 text-sm font-medium text-white/60 hover:text-white transition-colors rounded-md"
      >
        <span className="flex items-center gap-3">
          {icon} {title}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? -180 : 0 }}
          className="rtl:rotate-180"
        >
          <ChevronDown size={16} />
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="ltr:pl-4 rtl:pr-4 border-l rtl:border-r rtl:border-l-0 border-white/10 ltr:ml-[13px] rtl:mr-[13px] mt-2 overflow-hidden"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const TemplateSidebar: React.FC<TemplateSidebarProps> = ({
  width,
  onDeleteClick,
}) => {
  const { t } = useTranslation("templates");
  const { navigateToTemplate } = useTemplatesRouting();
  const queryClient = useQueryClient();
  const { setSnackbar } = useAlert();

  const [creationType, setCreationType] = useState<
    "blank" | "copy" | "upload" | null
  >(null);

  const {
    myTemplates,
    publicTemplates,
    isLoading,
    createTemplate,
    isCreating,
    isDeleting,
    myTemplatesPage,
    setMyTemplatesPage,
  } = useTemplates({
    onTemplateCreated: (templateId) => navigateToTemplate(templateId),
  });

  const {
    activeTemplateId,
    setActiveTemplateId,
    setSearchQuery,
    setTagQuery,
    addTab,
  } = useTemplatesStore();

  const { content } = useEditorState();
  const [showFilters, setShowFilters] = useState(false);
  const [isCreateMenuOpen, setIsCreateMenuOpen] = useState(false);
  const createMenuRef = useRef<HTMLDivElement>(null);

  const [nameSearch, setNameSearch] = useState("");
  const [tagsSearch, setTagsSearch] = useState("");
  const debouncedName = useDebounce(nameSearch, 500);
  const debouncedTags = useDebounce(tagsSearch, 500);

  const [wasCreating, setWasCreating] = useState(isCreating);

  useEffect(() => {
    // When `isCreating` just finished (i.e., it *was* true, but *is now* false)
    if (wasCreating && !isCreating) {
      setCreationType(null); // Reset the creation type
      if (isCreateMenuOpen) {
        setIsCreateMenuOpen(false); // Close the menu
      }
    }
    // Update the previous state for the next render
    setWasCreating(isCreating);
  }, [isCreating, wasCreating, isCreateMenuOpen]);

  useEffect(() => {
    setSearchQuery(debouncedName);
    setTagQuery(debouncedTags);
  }, [debouncedName, debouncedTags, setSearchQuery, setTagQuery]);

  // Click outside listener for custom create dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        !isCreating &&
        createMenuRef.current &&
        !createMenuRef.current.contains(event.target as Node)
      ) {
        setIsCreateMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isCreating]);

  const clearAll = () => {
    setNameSearch("");
    setTagsSearch("");
  };

  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setCreationType("upload"); // Set type before reading
      const reader = new FileReader();
      reader.onload = (e) =>
        createTemplate({
          content: e.target?.result as string,
          name: file.name,
        });
      reader.readAsText(file);
      e.target.value = "";
    } else {
      setCreationType(null); // Reset if no file is selected
    }
  };

  const handleNewTemplate = () => {
    setCreationType("blank");
    const timestamp = new Date()
      .toISOString()
      .slice(0, 19)
      .replace(/[:-]/g, "");
    const templateName = `New Template ${timestamp}`;

    createTemplate({
      content: `id: new-template-${timestamp}
info:
  name: ${templateName}
  author: User
  severity: info
  description: A new template created from the panel

requests:
  - method: GET
    path:
      - "{{BaseURL}}"
    headers:
      User-Agent: "Tabarzin Scanner"
    
    matchers-condition: and
    matchers:
      - type: status
        status:
          - 200`,
      name: templateName,
    });
  };

  const handleUploadClick = () => {
    // We set the creationType in handleFileChange,
    // because the user might cancel the file dialog.
    fileInputRef.current?.click();
  };

  const handleCopyClick = () => {
    setCreationType("copy");
    if (!activeTemplateId || !content || !content.trim()) {
      setSnackbar({
        open: true,
        message: "Please open a template with valid content to copy.",
        severity: "error",
      });
      setCreationType(null);
      return;
    }

    let parsedContent: any;
    try {
      parsedContent = load(content);
      if (typeof parsedContent !== "object" || parsedContent === null) {
        throw new Error("Invalid YAML structure. Content is not an object.");
      }
    } catch (e: any) {
      setSnackbar({
        open: true,
        message: `Invalid YAML: ${e.message || "Cannot parse content."}`,
        severity: "error",
      });
      setCreationType(null);
      return;
    }

    const timestamp = new Date()
      .toISOString()
      .slice(0, 19)
      .replace(/[:-]/g, "");

    const newId = `copied-template-${timestamp}`;
    const newName = `Copied - ${
      parsedContent?.info?.name || "Template"
    } ${timestamp}`;

    parsedContent.id = newId;
    if (!parsedContent.info) {
      parsedContent.info = {};
    }
    parsedContent.info.name = newName;
    parsedContent.info.author = "User";

    let newContent: string;
    try {
      newContent = dump(parsedContent);
    } catch (e: any) {
      setSnackbar({
        open: true,
        message: `Failed to serialize new template: ${e.message}`,
        severity: "error",
      });
      setCreationType(null);
      return;
    }

    createTemplate(
      {
        name: newName,
        content: newContent,
      },
      {
        onSuccess: async (newTemplate) => {
          if (!newTemplate?.data?.id) {
            setSnackbar({
              open: true,
              message: "Template created, but no ID was returned.",
              severity: "warning",
            });
            return;
          }
          await queryClient.invalidateQueries({ queryKey: ["myTemplates"] });
          setSnackbar({
            open: true,
            message: "Template copied successfully!",
            severity: "success",
          });
          navigateToTemplate(String(newTemplate.data.id));
        },
        onError: (err: any) => {
          setSnackbar({
            open: true,
            message: err.response?.data?.message || "Failed to copy template.",
            severity: "error",
          });
        },
      }
    );
  };

  const handleTemplateClick = (id: string, name: string) => {
    addTab({ id, name });
    setActiveTemplateId(id);
    navigateToTemplate(id);
  };

  const listVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: { opacity: 1, y: 0 },
  };

  const isLoadingBlank = isCreating && creationType === "blank";
  const isLoadingUpload = isCreating && creationType === "upload";
  const isLoadingCopy = isCreating && creationType === "copy";

  return (
    <motion.aside
      style={{ width }}
      className="bg-black/50 backdrop-blur-lg ltr:border-r rtl:border-l border-white/10 flex flex-col h-[calc(100vh-72px)] flex-shrink-0"
    >
      <div className="p-4 space-y-4 ltr:border-b rtl:border-b border-white/10 flex-shrink-0">
        <div className="relative" ref={createMenuRef}>
          <Button
            onClick={() => setIsCreateMenuOpen(!isCreateMenuOpen)}
            variant="primary"
            className="w-full !justify-between"
            icon={<FilePlus size={16} />}
            disabled={isCreating} // Disable main button while any creation is in progress
          >
            {t("templates.sidebar.new")}
            <motion.span
              animate={{ rotate: isCreateMenuOpen ? 180 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <ChevronDown size={16} />
            </motion.span>
          </Button>

          <AnimatePresence>
            {isCreateMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="absolute top-full left-0 mt-2 w-full z-20 bg-[#1c1c1c] border border-white/10 rounded-lg shadow-2xl p-2 space-y-1"
              >
                <button
                  onClick={handleNewTemplate}
                  disabled={isCreating}
                  className="w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm text-white/90 hover:bg-white/10 transition-colors disabled:opacity-60"
                >
                  {isLoadingBlank ? (
                    <Loader2 size={16} className="animate-spin" />
                  ) : (
                    <FilePlus size={16} />
                  )}
                  {isLoadingBlank
                    ? t("templates.editor.saving")
                    : t("templates.sidebar.newBlank")}
                </button>
                <button
                  onClick={handleUploadClick}
                  disabled={isCreating}
                  className="w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm text-white/90 hover:bg-white/10 transition-colors disabled:opacity-60"
                >
                  {isLoadingUpload ? (
                    <Loader2 size={16} className="animate-spin" />
                  ) : (
                    <UploadCloud size={16} />
                  )}
                  {isLoadingUpload
                    ? t("templates.editor.saving")
                    : t("templates.sidebar.uploadFile")}
                </button>
                <button
                  onClick={handleCopyClick}
                  disabled={isCreating || !activeTemplateId || !content?.trim()}
                  className="w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm text-white/90 hover:bg-white/10 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isLoadingCopy ? (
                    <Loader2 size={16} className="animate-spin" />
                  ) : (
                    <Copy size={16} />
                  )}
                  {isLoadingCopy
                    ? t("templates.editor.copying")
                    : t("templates.sidebar.copyCurrent")}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
          accept=".yaml,.yml"
        />

        <Button
          onClick={() => setShowFilters(!showFilters)}
          variant="ghost"
          className="w-full !justify-start bg-black/20 backdrop-blur-md border border-white/10 text-white/80 hover:bg-white/10 hover:text-white transition-all duration-200 rounded-md"
          icon={<Filter size={16} />}
        >
          {t("templates.sidebar.filters")}
        </Button>
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="space-y-3 overflow-hidden"
            >
              <Input
                value={nameSearch}
                onChange={(e) => setNameSearch(e.target.value)}
                placeholder={t("templates.sidebar.searchByName")}
                icon={<Search size={16} />}
              />
              <Input
                value={tagsSearch}
                onChange={(e) => setTagsSearch(e.target.value)}
                placeholder={t("templates.sidebar.searchByTags")}
                icon={<Tags size={16} />}
              />
              {(nameSearch || tagsSearch) && (
                <div className="flex items-center gap-2 flex-wrap">
                  {nameSearch && (
                    <motion.div
                      layout
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex items-center gap-1 bg-black/20 backdrop-blur-md border border-white/10 text-xs px-2 py-1 rounded-full text-white/80"
                    >
                      {t("templates.sidebar.nameFilter")}
                      <span className="font-semibold">{nameSearch}</span>
                      <button
                        onClick={() => setNameSearch("")}
                        className="hover:text-white"
                      >
                        <X size={12} />
                      </button>
                    </motion.div>
                  )}
                  {tagsSearch && (
                    <motion.div
                      layout
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex items-center gap-1 bg-black/20 backdrop-blur-md border border-white/10 text-xs px-2 py-1 rounded-full text-white/80"
                    >
                      {t("templates.sidebar.tagsFilter")}:{" "}
                      <span className="font-semibold">{tagsSearch}</span>
                      <button
                        onClick={() => setTagsSearch("")}
                        className="hover:text-white"
                      >
                        <X size={12} />
                      </button>
                    </motion.div>
                  )}
                  <button
                    onClick={clearAll}
                    className="text-xs text-white/50 hover:text-white hover:underline"
                  >
                    {t("templates.sidebar.clearAll")}
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex-1 overflow-y-auto p-2 space-y-1 scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent">
        {isLoading && !myTemplates && !publicTemplates ? (
          <div className="flex justify-center items-center h-full text-white/50">
            <Loader2 className="animate-spin" size={24} />
          </div>
        ) : (
          <motion.div
            variants={listVariants}
            initial="hidden"
            animate="visible"
          >
            <SectionWrapper
              title={t("templates.sidebar.myTemplates")}
              icon={<Home size={16} />}
              defaultOpen
            >
              {myTemplates?.results && myTemplates.results.length > 0 ? (
                <>
                  {myTemplates.results.map((t: MyTemplate) => (
                    <motion.div
                      layout
                      variants={itemVariants}
                      key={t.id}
                      className="group flex items-center justify-between ml-2 my-1 gap-1"
                    >
                      <button
                        onClick={() =>
                          handleTemplateClick(String(t.id), t.name)
                        }
                        className={`flex-1 min-w-0 text-left flex items-center gap-2 px-2 py-1.5 rounded-md text-sm transition-colors relative ${
                          activeTemplateId === String(t.id)
                            ? "text-white bg-black/20 backdrop-blur-md border border-white/10"
                            : "text-white/70 hover:bg-white/10 hover:text-white"
                        }`}
                      >
                        {activeTemplateId === String(t.id) && (
                          <motion.div
                            layoutId="activeTemplateBg"
                            className="absolute inset-0 bg-sky-500/10 rounded-md border border-sky-500/30"
                          />
                        )}
                        <FileIcon
                          size={14}
                          className="relative z-10 flex-shrink-0"
                        />
                        <span className="truncate relative z-10">{t.name}</span>
                      </button>
                      <button
                        onClick={() => onDeleteClick(t)}
                        disabled={isDeleting}
                        className="p-1 opacity-0 group-hover:opacity-100 text-red-500 hover:bg-red-500/10 rounded-full transition-opacity flex-shrink-0"
                      >
                        <Trash2 size={14} />
                      </button>
                    </motion.div>
                  ))}
                  {myTemplates.total_results > myTemplates.result_count && (
                    <Pagination
                      currentPage={myTemplatesPage}
                      totalPage={myTemplates.total_pages}
                      pageSize={myTemplates.result_count}
                      onPageChange={setMyTemplatesPage}
                    />
                  )}
                </>
              ) : (
                <p className="text-xs text-center text-white/40 p-3">
                  {t("templates.sidebar.noPrivateTemplates")}
                </p>
              )}
            </SectionWrapper>

            <SectionWrapper
              title={t("templates.sidebar.publicTemplates")}
              icon={<FolderIcon size={16} />}
              defaultOpen
            >
              {publicTemplates &&
              (publicTemplates.subfolders || publicTemplates.templates) ? (
                <>
                  {Object.entries(publicTemplates.subfolders).map(
                    ([name, data]: [string, SubfolderInfo]) => {
                      const folderPath = data.path || data.base_path || "";
                      return (
                        <FolderAccordion
                          key={folderPath}
                          name={name}
                          path={folderPath}
                          count={data.count}
                        />
                      );
                    }
                  )}
                  {publicTemplates.templates.map((template: MyTemplate) => (
                    <motion.button
                      key={template.id}
                      variants={itemVariants}
                      onClick={() =>
                        handleTemplateClick(String(template.id), template.name)
                      }
                      className={`w-full text-left flex items-center gap-2 px-2 py-1.5 ml-2 my-1 rounded-md text-sm transition-colors relative ${
                        activeTemplateId === String(template.id)
                          ? "text-white bg-black/20 backdrop-blur-md border border-white/10"
                          : "text-white/70 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      {activeTemplateId === String(template.id) && (
                        <motion.div
                          layoutId="activeTemplateBg"
                          className="absolute inset-0 bg-sky-500/10 rounded-md border border-sky-500/30"
                        />
                      )}
                      <FileIcon size={14} className="relative z-10" />
                      <span className="truncate relative z-10">
                        {template.name}
                      </span>
                    </motion.button>
                  ))}
                </>
              ) : (
                <p className="text-xs text-center text-white/40 p-3">
                  {t("templates.sidebar.noPublicTemplates")}
                </p>
              )}
            </SectionWrapper>
          </motion.div>
        )}
      </div>
    </motion.aside>
  );
};
