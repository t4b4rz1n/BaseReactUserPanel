// src/features/templates/pages/TemplatesPage.tsx
import { motion } from "framer-motion";
import React, { useMemo, useRef, useState } from "react";
import { useDocumentTitle } from "../../../hooks/useDocumentTitle";
import { EditorPanel } from "../components/EditorPanel";
import { TemplateSidebar } from "../components/TemplateSidebar";
import DeleteTemplateDialog from "../components/DeleteTemplateDialog";
import { useTemplates } from "../hooks/useTemplates";
import { useTemplatesRouting } from "../hooks/useTemplatesRouting";
import { MyTemplate } from "../types/templates.types";
import { useTranslation } from "react-i18next";
import { useTemplatesStore } from "../store/templates.store";
import UnsavedChangesModal from "../components/UnsavedChangesModal";

const TemplatesPage: React.FC = () => {
  const { t } = useTranslation("templates");
  useDocumentTitle(t("templates.documentTitle"));
  const [sidebarWidth, setSidebarWidth] = useState(350);

  const [deleteTarget, setDeleteTarget] = useState<MyTemplate | null>(null);
  const [tabsToClose, setTabsToClose] = useState<string[] | null>(null);
  const { navigateToTemplate, navigateToTemplates } = useTemplatesRouting();

  const {
    openTabs,
    activeTemplateId,
    removeTabs,
    setActiveTemplateId,
    setTabSaveStatus,
    activeTemplateContent,
  } = useTemplatesStore();

  const handleDeletionSuccess = () => {
    setDeleteTarget(null);
  };

  const { deleteTemplate, isDeleting, updateTemplateMutation } = useTemplates({
    onTemplateDeleted: handleDeletionSuccess,
  });

  const { i18n } = useTranslation();
  const isRTL = i18n.dir() === "rtl";
  const sidebarRef = useRef<HTMLDivElement>(null);

  const handleDrag = (event: MouseEvent) => {
    if (!sidebarRef.current) return;
    const mouseX = event.clientX;
    const windowWidth = window.innerWidth;
    let newWidth = isRTL ? windowWidth - mouseX : mouseX;
    newWidth = Math.max(300, Math.min(newWidth, 600));
    setSidebarWidth(newWidth);
  };

  const handleConfirmDelete = () => {
    if (deleteTarget) {
      deleteTemplate(String(deleteTarget.id));
    }
  };

  const canSaveInModal = useMemo(() => {
    if (!tabsToClose || tabsToClose.length !== 1) return false;
    const tabId = tabsToClose[0];
    const tab = openTabs.find((t) => t.id === tabId);
    return tabId === activeTemplateId && tab?.saveStatus === "unsaved";
  }, [tabsToClose, activeTemplateId, openTabs]);

  const activeTab = openTabs.find((t) => t.id === activeTemplateId);
  const activeTabCanBeSaved = !!activeTab && !activeTemplateId?.includes("/"); // A simple check: public templates have paths.

  const requestCloseTabs = (tabIds: string[]) => {
    const tabs = openTabs.filter((t) => tabIds.includes(t.id));
    const unsavedTabs = tabs.filter((t) => t.saveStatus === "unsaved");

    if (unsavedTabs.length === 0) {
      performCloseTabs(tabIds);
    } else {
      setTabsToClose(tabIds);
    }
  };

  const performCloseTabs = (tabIds: string[]) => {
    const isClosingActiveTab =
      !!activeTemplateId && tabIds.includes(activeTemplateId);
    const remainingTabs = openTabs.filter((t) => !tabIds.includes(t.id));

    removeTabs(tabIds);

    if (isClosingActiveTab) {
      if (remainingTabs.length > 0) {
        const closedTabIndex = openTabs.findIndex(
          (t) => t.id === activeTemplateId
        );
        const nextActiveTab =
          remainingTabs[closedTabIndex] ||
          remainingTabs[closedTabIndex - 1] ||
          remainingTabs[0];
        setActiveTemplateId(nextActiveTab.id);
        navigateToTemplate(nextActiveTab.id);
      } else {
        setActiveTemplateId(null);
        navigateToTemplates();
      }
    }
  };

  const handleCancelClose = () => {
    setTabsToClose(null);
  };

  const handleDiscardAndClose = () => {
    if (!tabsToClose) return;
    performCloseTabs(tabsToClose);
    setTabsToClose(null);
  };

  const handleSaveAndClose = async () => {
    if (!canSaveInModal || !tabsToClose || !activeTemplateId) return;

    setTabSaveStatus(activeTemplateId, "saving");
    try {
      await updateTemplateMutation.mutateAsync({
        id: activeTemplateId,
        content: activeTemplateContent,
      });
      setTabSaveStatus(activeTemplateId, "saved");
      performCloseTabs(tabsToClose);
      setTabsToClose(null);
    } catch (e) {
      console.error("Failed to save and close", e);
      setTabSaveStatus(activeTemplateId, "unsaved");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.7, ease: "easeInOut" }}
      className="flex max-h-screen w-full text-gray-300 font-sans overflow-hidden"
    >
      <div className="flex w-full h-full z-10">
        <TemplateSidebar width={sidebarWidth} onDeleteClick={setDeleteTarget} />

        <motion.div
          drag="x"
          ref={sidebarRef}
          onDrag={handleDrag}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0}
          className="w-2 flex-shrink-0 cursor-col-resize flex items-center justify-center group"
        >
          <div className="w-[1.5px] h-10 bg-white/10 rounded-full transition-colors duration-300 group-hover:bg-sky-400"></div>
        </motion.div>

        {/* Pass the request function to the TabBar */}
        <EditorPanel onRequestCloseTabs={requestCloseTabs} />
      </div>

      <DeleteTemplateDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
        isLoading={isDeleting}
        templateName={deleteTarget?.name || ""}
      />

      {/* Add the new modal */}
      <UnsavedChangesModal
        isOpen={!!tabsToClose}
        onClose={handleCancelClose}
        onDiscard={handleDiscardAndClose}
        onSave={handleSaveAndClose}
        canSave={canSaveInModal && activeTabCanBeSaved}
        isSaving={updateTemplateMutation.isPending}
      />
    </motion.div>
  );
};

export default TemplatesPage;
