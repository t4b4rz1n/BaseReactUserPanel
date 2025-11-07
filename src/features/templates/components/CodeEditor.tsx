import { yaml } from "@codemirror/lang-yaml";
import {
  defaultSettingsDarcula,
  darculaDarkStyle,
} from "@uiw/codemirror-theme-darcula";
import ReactCodeMirror from "@uiw/react-codemirror";
import { AnimatePresence, cubicBezier, motion } from "framer-motion";
import { Loader2 } from "lucide-react";
import React from "react";
import { autocompletion } from "@codemirror/autocomplete";
import { autoComplete } from "../utils/autoComplete";
import { documentationHover } from "../utils/documentationHover";
import { AnimatedPlaceholder } from "./AnimatedPlaceholder";
import createTheme from "@uiw/codemirror-themes";

interface CodeEditorProps {
  content: string;
  onContentChange: (value: string) => void;
  isLoadingTemplateContent: boolean;
  activeTemplateId: string | null;
}

export const CodeEditor: React.FC<CodeEditorProps> = ({
  content,
  onContentChange,
  isLoadingTemplateContent,
  activeTemplateId,
}) => {
  const panelVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: cubicBezier(0.22, 1, 0.36, 1),
      },
    },
    exit: { opacity: 0, y: -10 },
  };

  const customTheme = createTheme({
    settings: {
      ...defaultSettingsDarcula,
      gutterBackground: "#131316",
      background: "#131316",
    },
    theme: "dark",
    styles: darculaDarkStyle,
  });

  return (
    <main className="flex-1 relative overflow-y-auto">
      <AnimatePresence mode="wait">
        {isLoadingTemplateContent && activeTemplateId ? (
          <motion.div
            key="loader"
            variants={panelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="absolute inset-0 flex items-center justify-center bg-[#101014]"
          >
            <Loader2 className="animate-spin text-white/50" size={48} />
          </motion.div>
        ) : activeTemplateId ? (
          <motion.div
            key="editor"
            variants={panelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="h-full"
          >
            <ReactCodeMirror
              value={content}
              onChange={onContentChange}
              height="100%"
              theme={customTheme}
              extensions={[
                yaml(),
                autocompletion({ override: [autoComplete] }),
                documentationHover,
                customTheme,
              ]}
              style={{
                direction: "ltr",
                height: "100%",
                width: "100%",
                fontSize: "16px",
              }}
              basicSetup={{
                lineNumbers: true,
                foldGutter: true,
                autocompletion: true,
                highlightActiveLine: true,
                bracketMatching: true,
                allowMultipleSelections: true,
                tabSize: 2,
              }}
            />
          </motion.div>
        ) : (
          <AnimatedPlaceholder />
        )}
      </AnimatePresence>
    </main>
  );
};
