import { useCallback, useEffect, useMemo, useState } from "react";
import { useTemplates } from "./useTemplates";
import { useTemplatesStore } from "../store/templates.store";

export const useEditorState = () => {
  const {
    activeTemplateId,
    updateTabName,
    openTabs,
    setTabSaveStatus,
    setActiveTemplateContent,
  } = useTemplatesStore();

  const {
    activeTemplateContent: fetchedTemplateContent,
    isLoadingTemplateContent,
    updateTemplateMutation,
    myTemplates,
  } = useTemplates();

  const [content, setContent] = useState("");

  const saveStatus = useMemo(
    () =>
      openTabs.find((t) => t.id === activeTemplateId)?.saveStatus || "saved",
    [openTabs, activeTemplateId]
  );

  const isMyTemplate = useMemo(() => {
    if (!activeTemplateId || !myTemplates?.results) return false;
    return myTemplates.results.some(
      (t) => t.id.toString() === activeTemplateId
    );
  }, [activeTemplateId, myTemplates]);

  const canSave = !!(fetchedTemplateContent && isMyTemplate);

  // Load template content
  useEffect(() => {
    if (fetchedTemplateContent) {
      if (saveStatus !== "unsaved") {
        setContent(fetchedTemplateContent.content);
        setActiveTemplateContent(fetchedTemplateContent.content);
      }
      if (activeTemplateId) {
        updateTabName(
          activeTemplateId,
          fetchedTemplateContent.name || `Template ${activeTemplateId}`
        );
      }
    } else if (!fetchedTemplateContent) {
      setContent("");
      setActiveTemplateContent("");
    }
  }, [
    fetchedTemplateContent,
    activeTemplateId,
    updateTabName,
    saveStatus,
    setActiveTemplateContent,
  ]);

  const onContentChange = useCallback(
    (value: string) => {
      setContent(value);
      setActiveTemplateContent(value);
      if (activeTemplateId) {
        setTabSaveStatus(activeTemplateId, "unsaved");
      }
    },
    [activeTemplateId, setTabSaveStatus, setActiveTemplateContent]
  );

  const saveChanges = useCallback((): Promise<any> => {
    if (canSave && activeTemplateId && saveStatus === "unsaved") {
      setTabSaveStatus(activeTemplateId, "saving");
      return updateTemplateMutation.mutateAsync(
        { id: activeTemplateId, content: content },
        {
          onSuccess: () => {
            setTabSaveStatus(activeTemplateId, "saved");
          },
          onError: () => {
            setTabSaveStatus(activeTemplateId, "unsaved");
          },
        }
      );
    }
    return Promise.resolve();
  }, [
    canSave,
    activeTemplateId,
    content,
    saveStatus,
    updateTemplateMutation,
    setTabSaveStatus,
  ]);

  return {
    content,
    saveStatus,
    canSave,
    isLoadingTemplateContent,
    isUpdating: updateTemplateMutation.isPending,
    activeTemplateId,
    onContentChange,
    saveChanges, // Expose the promise-returning save function
  };
};
