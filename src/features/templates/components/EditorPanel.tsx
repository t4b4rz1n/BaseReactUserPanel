import React from "react";
import { useTemplates } from "../hooks/useTemplates";
import { useTemplatesRouting } from "../hooks/useTemplatesRouting";
import { useEditorState } from "../hooks/useEditorState";
import { useTargetSelection } from "../hooks/useTargetSelection";
import { TabBar } from "./TabBar";
import { TargetSelector } from "./TargetSelector";
import { EditorActions } from "./EditorActions";
import { CodeEditor } from "./CodeEditor";

interface EditorPanelProps {
  onRequestCloseTabs: (tabIds: string[]) => void;
}

export const EditorPanel: React.FC<EditorPanelProps> = ({
  onRequestCloseTabs,
}) => {
  const { navigateToScan } = useTemplatesRouting();
  const { startScan, isScanning } = useTemplates({
    onScanStarted: (scanId, historyId) => navigateToScan(scanId, historyId),
  });

  // Custom hooks for state management
  const {
    content,
    saveStatus,
    canSave,
    isLoadingTemplateContent,
    activeTemplateId,
    onContentChange,
    saveChanges,
  } = useEditorState();

  const {
    targetType,
    setTargetType,
    urls,
    setUrls,
    singleUrl,
    setSingleUrl,
    getTargets,
    hasValidTargets,
  } = useTargetSelection();

  const handleScan = (e: React.FormEvent) => {
    e.preventDefault();
    const targets = getTargets();
    if (activeTemplateId && targets.length > 0) {
      startScan({ templateId: activeTemplateId, urls: targets });
    }
  };

  return (
    <section className="flex-1 flex flex-col h-[calc(100vh-72px)] bg-[#101014] min-w-0">
      <TabBar onRequestCloseTabs={onRequestCloseTabs} />

      <form onSubmit={handleScan}>
        <header className="p-3 border-b border-white/10 flex items-center justify-between gap-4 flex-shrink-0 z-10">
          <TargetSelector
            targetType={targetType}
            setTargetType={setTargetType}
            urls={urls}
            setUrls={setUrls}
            singleUrl={singleUrl}
            setSingleUrl={setSingleUrl}
          />

          <EditorActions
            canSave={canSave}
            saveStatus={saveStatus}
            isScanning={isScanning}
            activeTemplateId={activeTemplateId}
            hasValidTargets={hasValidTargets()}
            onScan={handleScan}
            onSave={saveChanges} // Pass the save function
          />
        </header>
      </form>

      <CodeEditor
        content={content}
        onContentChange={onContentChange}
        isLoadingTemplateContent={isLoadingTemplateContent}
        activeTemplateId={activeTemplateId}
      />
    </section>
  );
};
