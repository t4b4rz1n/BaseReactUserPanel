import { motion, AnimatePresence } from "framer-motion";
import { Loader2, X } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useTemplatesStore } from "../store/templates.store";
import { useTemplatesRouting } from "../hooks/useTemplatesRouting"; // <-- FIX: This import is now correctly added back

interface TabBarProps {
  className?: string;
  onRequestCloseTabs: (tabIds: string[]) => void; // New prop
}

interface ContextMenu {
  x: number;
  y: number;
  tabId: string;
}

export const TabBar: React.FC<TabBarProps> = ({
  className = "",
  onRequestCloseTabs,
}) => {
  const { openTabs, activeTemplateId, setActiveTemplateId, reorderTabs } =
    useTemplatesStore();

  const { navigateToTemplate } = useTemplatesRouting(); // <-- This line now works
  const [contextMenu, setContextMenu] = useState<ContextMenu | null>(null);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  const handleTabClick = (tabId: string) => {
    setActiveTemplateId(tabId);
    navigateToTemplate(tabId);
  };

  const handleTabClose = (e: React.MouseEvent, tabId: string) => {
    e.stopPropagation();
    onRequestCloseTabs([tabId]);
  };

  const handleContextMenu = (e: React.MouseEvent, tabId: string) => {
    e.preventDefault();
    setContextMenu({
      x: e.clientX,
      y: e.clientY,
      tabId,
    });
  };

  const closeContextMenu = () => {
    setContextMenu(null);
  };

  const handleCloseTab = (tabId: string) => {
    onRequestCloseTabs([tabId]);
    closeContextMenu();
  };

  const handleCloseOtherTabs = (keepTabId: string) => {
    const tabIdsToClose = openTabs
      .filter((tab) => tab.id !== keepTabId)
      .map((tab) => tab.id);
    onRequestCloseTabs(tabIdsToClose);
    closeContextMenu();
  };

  const handleCloseAllTabs = () => {
    const tabIdsToClose = openTabs.map((tab) => tab.id);
    onRequestCloseTabs(tabIdsToClose);
    closeContextMenu();
  };

  // Drag and Drop handlers
  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/html", "");

    // Create a custom drag image
    const dragImage = e.currentTarget.cloneNode(true) as HTMLElement;
    dragImage.style.transform = "rotate(5deg)";
    dragImage.style.opacity = "0.8";
    document.body.appendChild(dragImage);
    e.dataTransfer.setDragImage(dragImage, 0, 0);

    // Clean up the drag image after a short delay
    setTimeout(() => {
      document.body.removeChild(dragImage);
    }, 0);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";

    if (draggedIndex !== null && draggedIndex !== index) {
      setDragOverIndex(index);
    }
  };

  const handleDragLeave = () => {
    setDragOverIndex(null);
  };

  const handleDrop = (e: React.DragEvent, dropIndex: number) => {
    e.preventDefault();

    if (draggedIndex !== null && draggedIndex !== dropIndex) {
      reorderTabs(draggedIndex, dropIndex);
    }

    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  // Close context menu when clicking outside
  useEffect(() => {
    const handleClickOutside = () => {
      if (contextMenu) {
        closeContextMenu();
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, [contextMenu]);

  // Update URL when active template changes from store (e.g., when tab is closed)
  useEffect(() => {
    if (activeTemplateId) {
      navigateToTemplate(activeTemplateId);
    }
  }, [activeTemplateId, navigateToTemplate]);

  if (openTabs.length === 0) {
    return null;
  }

  return (
    <div
      className={`flex items-center bg-[#0a0a0f] border-b border-white/10 overflow-x-auto scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent ${className}`}
    >
      <AnimatePresence>
        {openTabs.map((tab, index) => (
          <motion.div
            key={tab.id}
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{
              opacity: 0,
              x: -15,
              transition: { duration: 0.15, ease: "easeOut" },
            }}
            transition={{ duration: 0.2, ease: "easeOut" }} // Simple ease
            className="flex-shrink-0"
          >
            <div
              draggable
              onDragStart={(e) => handleDragStart(e, index)}
              onDragEnd={handleDragEnd}
              onDragOver={(e) => handleDragOver(e, index)}
              onDragLeave={handleDragLeave}
              onDrop={(e) => handleDrop(e, index)}
              className={`
                group relative flex items-center border-r border-white/10 min-w-0 max-w-[200px] cursor-move
                transition-all duration-200
                ${
                  activeTemplateId === tab.id
                    ? "bg-[#101014]"
                    : "bg-[#0a0a0f] hover:bg-white/5"
                }
                ${draggedIndex === index ? "opacity-50 scale-95" : ""}
                ${
                  dragOverIndex === index && draggedIndex !== index
                    ? "border-l-4 border-blue-400 shadow-lg"
                    : ""
                }
              `}
            >
              {/* Active tab indicator */}
              {activeTemplateId === tab.id && (
                <motion.div
                  layoutId="activeTabIndicator"
                  className="absolute top-0 left-0 right-0 h-0.5 bg-blue-500"
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                />
              )}

              <button
                onClick={() => handleTabClick(tab.id)}
                onContextMenu={(e) => handleContextMenu(e, tab.id)}
                onMouseDown={(e) => {
                  // Middle click to close tab
                  if (e.button === 1) {
                    e.preventDefault();
                    onRequestCloseTabs([tab.id]); // Use new prop
                  }
                }}
                onDragStart={(e) => e.preventDefault()} // Prevent button from interfering with drag
                className={`
                  flex items-center gap-2 px-4 py-2.5 text-sm transition-colors duration-200 flex-1 min-w-0 cursor-pointer
                  ${
                    activeTemplateId === tab.id
                      ? "text-white"
                      : "text-white/70 hover:text-white"
                  }
                `}
              >
                <span className="truncate flex-1">{tab.name}</span>
              </button>

              {/* UNSAVED/SAVING INDICATOR */}
              <div className="flex-shrink-0 w-6 h-6 flex items-center justify-center mr-1">
                <AnimatePresence>
                  {tab.saveStatus === "saving" && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="text-white/50"
                    >
                      <Loader2 size={12} className="animate-spin" />
                    </motion.div>
                  )}
                  {tab.saveStatus === "unsaved" && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      title="Unsaved changes"
                    >
                      <div className="w-2.5 h-2.5 bg-blue-400 rounded-full shadow-[0_0_3px_#60a5fa]" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <button
                onClick={(e) => handleTabClose(e, tab.id)}
                onDragStart={(e) => e.preventDefault()} // Prevent close button from interfering with drag
                title={`Close ${tab.name}`}
                className={`
                  flex-shrink-0 p-1.5 mr-1 rounded-sm transition-all duration-200 cursor-pointer
                  ${
                    activeTemplateId === tab.id
                      ? "opacity-100 hover:bg-white/20 text-white/70 hover:text-white"
                      : "opacity-0 group-hover:opacity-100 hover:bg-white/10 text-white/50 hover:text-white/70"
                  }
                `}
              >
                <X size={12} />
              </button>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Context Menu */}
      {contextMenu && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.1 }}
          className="fixed z-50 bg-[#1a1a1f] border border-white/20 rounded-lg shadow-xl py-1 min-w-[160px]"
          style={{
            left: contextMenu.x,
            top: contextMenu.y,
          }}
        >
          <button
            onClick={() => handleCloseTab(contextMenu.tabId)}
            className="w-full px-3 py-2 text-left text-sm text-white/80 hover:bg-white/10 hover:text-white transition-colors"
          >
            Close Tab
          </button>
          <button
            onClick={() => handleCloseOtherTabs(contextMenu.tabId)}
            className={`w-full px-3 py-2 text-left text-sm transition-colors ${
              openTabs.length <= 1
                ? "text-white/40 cursor-not-allowed"
                : "text-white/80 hover:bg-white/10 hover:text-white"
            }`}
            disabled={openTabs.length <= 1}
          >
            Close Other Tabs
          </button>
          <button
            onClick={handleCloseAllTabs}
            className="w-full px-3 py-2 text-left text-sm text-white/80 hover:bg-white/10 hover:text-white transition-colors"
          >
            Close All Tabs
          </button>
        </motion.div>
      )}
    </div>
  );
};
