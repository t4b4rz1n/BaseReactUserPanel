import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import Modal from "../../../../components/Modal";
import Button from "../../../../components/Button";
import Input from "../../../../components/Input";
import { Save } from "lucide-react";

interface SaveLayoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (name: string) => void;
  existingNames?: string[]; // Optional: Pass existing names for validation
}

const SaveLayoutModal: React.FC<SaveLayoutModalProps> = ({
  isOpen,
  onClose,
  onSave,
  existingNames = [],
}) => {
  const { t } = useTranslation("keymetrics");
  const [layoutName, setLayoutName] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSave = () => {
    const trimmedName = layoutName.trim();
    if (!trimmedName) {
      setError(t("modals.saveLayout.errors.empty"));
      return;
    }
    if (trimmedName.toLowerCase() === "default") {
      setError(t("modals.saveLayout.errors.default"));
      return;
    }
    if (
      existingNames
        .map((name) => name.toLowerCase())
        .includes(trimmedName.toLowerCase())
    ) {
      setError(t("modals.saveLayout.errors.exists"));
      return;
    }
    setError(null);
    onSave(trimmedName);
    setLayoutName(""); // Reset input after saving
  };

  const handleClose = () => {
    setLayoutName(""); // Reset on close
    setError(null);
    onClose();
  };

  // Handle Enter key press in input
  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter" && layoutName.trim() && !error) {
      handleSave();
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={t("modals.saveLayout.title")}
    >
      <div className="space-y-5">
        <Input
          label={t("modals.saveLayout.label")}
          value={layoutName}
          onChange={(e) => {
            setLayoutName(e.target.value);
            if (error) setError(null);
          }}
          onKeyDown={handleKeyDown}
          placeholder={t("modals.saveLayout.placeholder")}
          error={error ?? undefined}
          autoFocus
          className="!border-indigo-500 !focus:border-indigo-400 !ring-indigo-300/50"
        />
        <div className="flex justify-end gap-3 pt-4 border-t border-indigo-500/20">
          <Button
            variant="secondary"
            onClick={handleClose}
            className="!border-zinc-600 !text-zinc-200 hover:!bg-zinc-800/50"
          >
            {t("modals.saveLayout.cancel")}
          </Button>
          <Button
            variant="primary"
            onClick={handleSave}
            disabled={!layoutName.trim() || !!error}
            icon={<Save size={16} />}
            className="!bg-indigo-600 !text-white hover:!bg-indigo-700 disabled:!bg-indigo-600/60"
          >
            {t("modals.saveLayout.save")}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default SaveLayoutModal;
