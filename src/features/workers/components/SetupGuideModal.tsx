import React, { useState } from "react";
import Modal from "../../../components/Modal";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check,
  Clipboard,
  Download,
  Terminal,
  Server,
  Monitor,
  BrainCircuit,
} from "lucide-react";
import { useTranslation } from "react-i18next";

const CopyButton: React.FC<{ textToCopy: string }> = ({ textToCopy }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={handleCopy}
      className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
      aria-label="Copy to clipboard"
    >
      {copied ? (
        <Check className="text-success" size={16} />
      ) : (
        <Clipboard className="text-white/60" size={16} />
      )}
    </button>
  );
};

const GuideContent: React.FC<{
  title: string;
  steps: any[];
  downloadLink: string;
  mainDescription: string;
  prerequisites?: string[];
  footerText?: string;
  downloadButtonText: string;
}> = ({
  steps,
  downloadLink,
  mainDescription,
  prerequisites,
  footerText,
  downloadButtonText,
  title,
}) => (
  <motion.div
    key={title}
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -20 }}
    transition={{ duration: 0.3 }}
  >
    <div className="flex items-center gap-3 text-sm text-white/70 bg-white/5 p-3 rounded-xl mb-6">
      <Terminal className="text-primary flex-shrink-0" />
      <p>{mainDescription}</p>
    </div>

    {prerequisites && (
      <div className="mb-6">
        <h4 className="font-bold text-white text-lg mb-2">Prerequisites</h4>
        <ul className="list-disc list-inside space-y-1 text-sm text-white/80">
          {prerequisites.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>
    )}

    <motion.ul
      className="space-y-2"
      variants={{
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
      }}
      initial="hidden"
      animate="visible"
    >
      {steps?.map((step, index) => (
        <motion.li
          key={index}
          className="flex gap-4"
          variants={{
            hidden: { opacity: 0, x: -20 },
            visible: { opacity: 1, x: 0 },
          }}
        >
          <div className="flex flex-col items-center">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 border border-primary/30 text-primary font-mono font-bold flex-shrink-0">
              {step.number}
            </div>
            {index < steps.length - 1 && (
              <div className="h-full w-px bg-white/10 my-2"></div>
            )}
          </div>
          <div
            className={`pb-6 flex-1 ${
              index === steps.length - 1 ? "pb-0" : ""
            }`}
          >
            <h4 className="font-bold text-white">{step.title}</h4>
            <p className="text-sm text-white/70 mt-1 whitespace-pre-line">
              {step.description}
            </p>
            {step.command && (
              <div className="relative mt-3 ">
                <pre className="bg-[#0D0D10] flex justify-between items-center text-white/80 p-4  rounded-lg text-sm font-mono whitespace-pre-wrap border border-white/10">
                  <code>{step.command}</code>
                  <CopyButton textToCopy={step.command} />
                </pre>
              </div>
            )}
          </div>
        </motion.li>
      ))}
    </motion.ul>

    {footerText && (
      <p className="text-sm text-white/60 mt-6 italic">{footerText}</p>
    )}

    <div className="mt-8 pt-6 border-t border-white/10">
      <a href={downloadLink} download>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full bg-primary text-black px-4 py-3 rounded-xl font-medium hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
        >
          <Download size={16} />
          {downloadButtonText}
        </motion.button>
      </a>
    </div>
  </motion.div>
);

const SetupGuideModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({
  isOpen,
  onClose,
}) => {
  const { t, i18n } = useTranslation("workers");
  const [activeTab, setActiveTab] = useState("docker");
  const dockerData = t("setupGuideModal.docker", {
    returnObjects: true,
  }) as any;

  const linuxData = t("setupGuideModal.linux", { returnObjects: true }) as any;
  const windowsData = t("setupGuideModal.windows", {
    returnObjects: true,
  }) as any;

  const tabs = [
    {
      id: "docker",
      label: t("setupGuideModal.dockerTab"),
      icon: <BrainCircuit size={16} />,
    },
    {
      id: "linux",
      label: t("setupGuideModal.linuxTab"),
      icon: <Server size={16} />,
    },
    {
      id: "windows",
      label: t("setupGuideModal.windowsTab"),
      icon: <Monitor size={16} />,
    },
  ];

  const contentDirection = i18n.language === "fa" ? "rtl" : "ltr";

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={t("setupGuideModal.title")}
      className="max-w-6xl "
    >
      <div className="flex border-b border-white/10 mb-6">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`${
              activeTab === tab.id
                ? "text-white border-primary"
                : "text-white/60 border-transparent"
            } flex items-center gap-2 px-4 py-3 border-b-2 font-medium transition-colors`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      <div
        className="max-h-[60vh] overflow-y-auto overflow-x-hidden"
        style={{ direction: "ltr" }}
      >
        <div className="pr-2" style={{ direction: contentDirection }}>
          <AnimatePresence mode="wait">
            {activeTab === "docker" && (
              <GuideContent
                {...dockerData}
                downloadLink={import.meta.env.VITE_DOCKER_WORKER}
              />
            )}
            {activeTab === "linux" && (
              <GuideContent
                {...linuxData}
                downloadLink={import.meta.env.VITE_LINUX_WORKER}
              />
            )}
            {activeTab === "windows" && (
              <GuideContent
                {...windowsData}
                downloadLink={import.meta.env.VITE_WINDOWS_WORKER}
              />
            )}
          </AnimatePresence>
        </div>
      </div>
    </Modal>
  );
};

export default SetupGuideModal;
