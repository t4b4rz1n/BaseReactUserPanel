import React, { useState, useEffect, useCallback, useMemo } from "react";
import { Responsive, WidthProvider, Layout } from "react-grid-layout";
import { AnimatePresence, motion } from "framer-motion";
import "/node_modules/react-grid-layout/css/styles.css";
import "/node_modules/react-resizable/css/styles.css";

import { Header } from "./Header";
import { FilterPanel } from "./FilterPanel";
import { WidgetSelector } from "./WidgetSelector";
import { defaultLayout, defaultWidgets } from "../../utils/mockData";
import { Filters, SavedLayout } from "../../types/keymetrics.types";
import { renderWidget } from "./WidgetRender";
import SaveLayoutModal from "./SaveLayoutModal";
import UpdateLayoutModal from "./UpdateLayoutModal";
import { useAlert } from "../../../../components/CustomizedSnackbar";
import { isRTL, applyDirection, normalizeLayout } from "../../utils/rtlUtils";

const ResponsiveGridLayout = WidthProvider(Responsive);

const gridStyle = `
  .react-grid-item.react-grid-placeholder {
    background: rgba(99, 102, 241, 0.15) !important;
    border-radius: 16px;
    border: 1.5px dashed rgba(167, 139, 250, 0.4);
    transition: all 0.2s ease-out;
    backdrop-filter: blur(4px);
  }
  .react-resizable-handle-se::after,
  .react-resizable-handle-sw::after,
  .react-resizable-handle-nw::after {
    content: "";
    position: absolute;
    border-color: #a78bfa !important;
    background: rgba(26, 26, 32, 0.9);
    width: 18px;
    height: 18px;
    border-radius: 3px;
    border-width: 2px;
    border-style: solid;
    display: block;
    box-sizing: border-box;
  }
  .react-resizable-handle-se::after {
    bottom: 2px;
    right: 2px;
    background: rgba(26, 26, 32, 0.9) url('data:image/svg+xml;utf8,<svg width="14" height="14" xmlns="http://www.w3.org/2000/svg"><path d="M3,11 L11,11 L11,3" stroke="white" stroke-width="2.3" stroke-linecap="round" fill="none" opacity="0.6"/></svg>') no-repeat center/12px 12px;
  }
  .react-resizable-handle-sw::after {
    bottom: 2px;
    left: 2px;
    background: rgba(26, 26, 32, 0.9) url('data:image/svg+xml;utf8,<svg width="14" height="14" xmlns="http://www.w3.org/2000/svg"><g transform="rotate(-90 7 7)"><path d="M3,11 L11,11 L11,3" stroke="white" stroke-width="2.3" stroke-linecap="round" fill="none" opacity="0.6"/></g></svg>') no-repeat center/12px 12px;
  }
  .react-resizable-handle-nw::after {
    top: 2px;
    left: 2px;
    background: rgba(26, 26, 32, 0.9) url('data:image/svg+xml;utf8,<svg width="14" height="14" xmlns="http://www.w3.org/2000/svg"><g transform="rotate(180 7 7)"><path d="M3,11 L11,11 L11,3" stroke="white" stroke-width="2.3" stroke-linecap="round" fill="none" opacity="0.6"/></g></svg>') no-repeat center/12px 12px;
  }
`;

export const KeyMetricsDashboard: React.FC = () => {
  const { setSnackbar } = useAlert();
  const [filters, setFilters] = useState<Filters>({
    dateRange: "day",
    severity: ["Critical", "High", "Medium", "Low"],
    assetType: ["IP", "Domain", "CIDR"],
    portStatus: ["open", "filtered", "closed"],
    changeType: ["critical", "new-asset", "scan"],
  });
  const [availableWidgets, setAvailableWidgets] = useState(defaultWidgets);
  const [layouts, setLayouts] = useState<{ lg: Layout[] }>({
    lg: defaultLayout,
  });
  const [currentBreakpoint, setCurrentBreakpoint] = useState<string>("lg");
  const [savedLayouts, setSavedLayouts] = useState<SavedLayout[]>(() => {
    const saved = localStorage.getItem("keymetrics_layouts_v3");
    try {
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      console.error("Failed to parse saved layouts from localStorage:", e);
      localStorage.removeItem("keymetrics_layouts_v3");
      return [];
    }
  });
  const [isEditable, setIsEditable] = useState(false);
  const [selectedLayoutName, setSelectedLayoutName] = useState("default");
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const [isSaveModalOpen, setIsSaveModalOpen] = useState(false);
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
  const [editBackup, setEditBackup] = useState<{
    layout: Layout[];
    widgets: Record<string, boolean>;
  } | null>(null);
  const [isRTLMode, setIsRTLMode] = useState(isRTL());
  const colsForBreakpoint = { lg: 12, md: 10, sm: 6, xs: 4, xxs: 2 };

  useEffect(() => {
    const checkRTL = () => setIsRTLMode(isRTL());
    checkRTL();
    const interval = setInterval(checkRTL, 100);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    localStorage.setItem("keymetrics_layouts_v3", JSON.stringify(savedLayouts));
  }, [savedLayouts]);

  const getBaseLayout = useCallback((): Layout[] => {
    return (
      layouts[currentBreakpoint as keyof typeof layouts] || layouts.lg || []
    );
  }, [layouts, currentBreakpoint]);

  const getCurrentLayout = useCallback((): Layout[] => {
    const layout = getBaseLayout();
    if (isRTLMode) {
      const cols =
        colsForBreakpoint[
          currentBreakpoint as keyof typeof colsForBreakpoint
        ] || 12;
      return applyDirection(layout, cols, true);
    }
    return layout;
  }, [getBaseLayout, currentBreakpoint, isRTLMode, colsForBreakpoint]);

  const getCurrentLayouts = useCallback((): { lg: Layout[] } => {
    const baseLayout = getBaseLayout();
    if (isRTLMode) {
      const cols =
        colsForBreakpoint[
          currentBreakpoint as keyof typeof colsForBreakpoint
        ] || 12;
      return { lg: applyDirection(baseLayout, cols, true) };
    }
    return { lg: baseLayout };
  }, [getBaseLayout, currentBreakpoint, isRTLMode, colsForBreakpoint]);

  const getReferenceLayout = useCallback((): Layout[] | null => {
    if (selectedLayoutName === "default") return defaultLayout;
    const saved = savedLayouts.find((l) => l.name === selectedLayoutName);
    return saved ? saved.layout : null;
  }, [savedLayouts, selectedLayoutName]);

  const isLayoutEqual = useCallback(
    (a: Layout[] | null, b: Layout[] | null): boolean => {
      if (!a || !b || a.length !== b.length) return false;
      const aSorted = [...a].sort((i, j) => i.i.localeCompare(j.i));
      const bSorted = [...b].sort((i, j) => i.i.localeCompare(j.i));
      return aSorted.every((itemA, index) => {
        const itemB = bSorted[index];
        return (
          itemA.i === itemB.i &&
          itemA.x === itemB.x &&
          itemA.y === itemB.y &&
          itemA.w === itemB.w &&
          itemA.h === itemB.h
        );
      });
    },
    []
  );

  const hasLayoutChanges = useMemo(
    () => !isLayoutEqual(getBaseLayout(), getReferenceLayout()),
    [getBaseLayout, getReferenceLayout, isLayoutEqual]
  );

  const handleSaveConfirm = useCallback(
    (name: string) => {
      const trimmedName = name.trim();
      if (trimmedName) {
        const currentLayout = getBaseLayout();
        const newSavedLayout: SavedLayout = {
          name: trimmedName,
          layout: [...currentLayout],
        };
        setSavedLayouts((prev) => [...prev, newSavedLayout]);
        setSelectedLayoutName(trimmedName);
        setIsSaveModalOpen(false);
        setSnackbar({
          open: true,
          message: `Layout "${trimmedName}" saved.`,
          severity: "success",
        });
        setIsEditable(false);
        setEditBackup(null);
      }
    },
    [getBaseLayout, setSnackbar]
  );

  const setAvailableWidgetsBasedOnLayout = useCallback((layout: Layout[]) => {
    const newAvailableWidgets = { ...defaultWidgets };
    const layoutWidgetIds = new Set(layout.map((item) => item.i));
    for (const widgetId in newAvailableWidgets) {
      newAvailableWidgets[widgetId] = layoutWidgetIds.has(widgetId);
    }
    setAvailableWidgets(newAvailableWidgets);
  }, []);

  const loadLayout = useCallback(
    (name: string) => {
      if (isEditable && editBackup) {
        setLayouts({ lg: editBackup.layout });
        setAvailableWidgets(editBackup.widgets);
        setIsEditable(false);
        setEditBackup(null);
      }
      let layoutToLoad: Layout[];
      if (name === "default") {
        layoutToLoad = defaultLayout;
      } else {
        const saved = savedLayouts.find((l) => l.name === name);
        layoutToLoad = saved ? saved.layout : defaultLayout;
      }
      const validLayoutToLoad = Array.isArray(layoutToLoad)
        ? layoutToLoad
        : defaultLayout;
      setLayouts({ lg: validLayoutToLoad });
      setAvailableWidgetsBasedOnLayout(validLayoutToLoad);
      setSelectedLayoutName(name);
    },
    [savedLayouts, setAvailableWidgetsBasedOnLayout, isEditable, editBackup]
  );

  const handleUpdateConfirm = useCallback(() => {
    if (selectedLayoutName === "default") {
      setSnackbar({
        open: true,
        message: "Cannot update default layout. Save as new.",
        severity: "warning",
      });
      return;
    }
    const currentLayout = getBaseLayout();
    setSavedLayouts((prev) =>
      prev.map((l) =>
        l.name === selectedLayoutName ? { ...l, layout: [...currentLayout] } : l
      )
    );
    setIsUpdateModalOpen(false);
    setSnackbar({
      open: true,
      message: `Layout "${selectedLayoutName}" updated.`,
      severity: "success",
    });
    setEditBackup(null);
    setIsEditable(false);
  }, [getBaseLayout, selectedLayoutName, setSnackbar]);

  const onLayoutChange = useCallback(
    (_newLayout: Layout[], allLayouts: { [key: string]: Layout[] }) => {
      if (isEditable) {
        const sanitizedLayouts = Object.keys(allLayouts).reduce(
          (acc, bp) => {
            const currentBpLayout = allLayouts[bp];
            if (Array.isArray(currentBpLayout)) {
              let sanitized = currentBpLayout.map((item) => ({
                ...item,
                x: Math.max(0, item.x || 0),
                y: Math.max(0, item.y || 0),
                w: Math.max(item.minW || 1, item.w || 1),
                h: Math.max(item.minH || 1, item.h || 1),
              }));
              if (isRTLMode) {
                const cols =
                  colsForBreakpoint[bp as keyof typeof colsForBreakpoint] || 12;
                sanitized = normalizeLayout(sanitized, cols, true);
              }
              acc[bp as keyof typeof allLayouts] = sanitized;
            } else {
              acc[bp as keyof typeof allLayouts] = [];
            }
            return acc;
          },
          {} as { [key: string]: Layout[] }
        );

        setLayouts((prev) => ({ ...prev, ...sanitizedLayouts }));
      }
    },
    [isEditable, isRTLMode, colsForBreakpoint]
  );

  const handleSetLayout = useCallback(
    (newLayout: Layout[]) => {
      const validNewLayout = Array.isArray(newLayout) ? newLayout : [];
      setLayouts({ lg: validNewLayout });
      setAvailableWidgetsBasedOnLayout(validNewLayout);
    },
    [setAvailableWidgetsBasedOnLayout]
  );

  const navigate = (path: string) => console.log(`Navigating to: ${path}`);

  const handleToggleEdit = useCallback(() => {
    if (!isEditable) {
      setEditBackup({
        layout: getBaseLayout(),
        widgets: { ...availableWidgets },
      });
      setIsEditable(true);
    } else {
      if (hasLayoutChanges && editBackup) {
        setLayouts({ lg: editBackup.layout });
        setAvailableWidgets(editBackup.widgets);
      }
      setIsEditable(false);
      setEditBackup(null);
    }
  }, [
    isEditable,
    getBaseLayout,
    availableWidgets,
    hasLayoutChanges,
    editBackup,
  ]);

  return (
    <div className="min-h-screen p-4 sm:p-6 lg:p-8 text-zinc-200 overflow-x-hidden">
      <style>{gridStyle}</style>
      <div className="max-w-screen-2xl mx-auto relative z-10">
        <Header
          selectedLayout={selectedLayoutName}
          savedLayouts={savedLayouts}
          onLayoutChange={loadLayout}
          isEditable={isEditable}
          onRequestSave={() => setIsSaveModalOpen(true)}
          hasLayoutChanges={hasLayoutChanges}
          onRequestUpdate={() => setIsUpdateModalOpen(true)}
          isFilterOpen={isFilterOpen}
          onToggleFilter={() => setIsFilterOpen((v) => !v)}
          onToggleEdit={handleToggleEdit}
        />

        <AnimatePresence>
          {isFilterOpen && (
            <motion.div
              key="filter-panel-wrapper"
              initial={{ height: 0, opacity: 0, marginTop: 0, marginBottom: 0 }}
              animate={{
                height: "auto",
                opacity: 1,
                marginTop: "1.5rem",
                marginBottom: "1.5rem",
              }}
              exit={{
                height: 0,
                opacity: 0,
                marginTop: 0,
                marginBottom: 0,
                transition: { duration: 0.2 },
              }}
              transition={{ duration: 0.3, ease: [0.25, 1, 0.5, 1] }}
              style={{ overflow: "hidden" }}
            >
              <FilterPanel filters={filters} setFilters={setFilters} />
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {isEditable && (
            <motion.div
              key="widget-selector-wrapper"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0, transition: { delay: 0.1 } }}
              exit={{ opacity: 0, y: -10, transition: { duration: 0.2 } }}
              className="mb-6"
            >
              <WidgetSelector
                availableWidgets={availableWidgets}
                setAvailableWidgets={setAvailableWidgets}
                setLayout={handleSetLayout}
                isEditable={isEditable}
                layout={getBaseLayout()}
              />
            </motion.div>
          )}
        </AnimatePresence>

        <div dir={isRTLMode ? "rtl" : "ltr"}>
          <ResponsiveGridLayout
            layouts={getCurrentLayouts()}
            breakpoints={{ lg: 1200, md: 996, sm: 768, xs: 480, xxs: 0 }}
            cols={{ lg: 12, md: 10, sm: 6, xs: 4, xxs: 2 }}
            rowHeight={30}
            onLayoutChange={onLayoutChange}
            onBreakpointChange={setCurrentBreakpoint}
            isDraggable={isEditable}
            isResizable={isEditable}
            resizeHandles={["se", "sw", "nw"]}
            draggableHandle=".drag-handle"
            margin={[20, 20]}
            containerPadding={[0, 0]}
            useCSSTransforms={!isRTLMode}
            compactType="vertical"
            preventCollision={false}
          >
            {getCurrentLayout()
              .filter((item) => availableWidgets[item.i])
              .map((item: Layout) => (
                <div
                  key={item.i}
                  data-grid={item}
                  className="group/widget z-10"
                >
                  {renderWidget(item.i, navigate, filters, isEditable)}
                </div>
              ))}
          </ResponsiveGridLayout>
        </div>
      </div>

      <SaveLayoutModal
        isOpen={isSaveModalOpen}
        onClose={() => setIsSaveModalOpen(false)}
        onSave={handleSaveConfirm}
        existingNames={savedLayouts.map((l) => l.name)}
      />

      <UpdateLayoutModal
        isOpen={isUpdateModalOpen}
        onClose={() => setIsUpdateModalOpen(false)}
        onConfirm={handleUpdateConfirm}
        layoutName={selectedLayoutName}
        disabled={!hasLayoutChanges}
      />
    </div>
  );
};
