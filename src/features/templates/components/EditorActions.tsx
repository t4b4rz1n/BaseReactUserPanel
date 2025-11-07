import { Check, Share, Zap, Save } from "lucide-react";
import React from "react";
import { useTranslation } from "react-i18next";
import Button from "../../../components/Button";
import { useAlert } from "../../../components/CustomizedSnackbar";
import { SaveStatus } from "../store/templates.store";

function cn(...inputs: (string | undefined | null | boolean)[]) {
  return inputs.filter(Boolean).join(" ");
}

interface EditorActionsProps {
  canSave: boolean;
  saveStatus: SaveStatus;
  isScanning: boolean;
  activeTemplateId: string | null;
  hasValidTargets: boolean;
  onScan: (e: React.FormEvent) => void;
  onSave: () => void;
}

export const EditorActions: React.FC<EditorActionsProps> = ({
  canSave,
  saveStatus,
  isScanning,
  activeTemplateId,
  hasValidTargets,
  onScan,
  onSave,
}) => {
  const { t } = useTranslation("templates");
  const { setSnackbar } = useAlert();

  const handleShareClick = () => {
    setSnackbar({
      open: true,
      message: "Template Shared!",
      severity: "success",
    });
  };

  const handleSaveClick = (e: React.MouseEvent) => {
    e.preventDefault();
    onSave();
  };

  const isSaving = saveStatus === "saving";
  const isUnsaved = saveStatus === "unsaved";
  const isSaved = saveStatus === "saved";

  let saveButtonIcon = <Save size={16} />;
  if (isSaved) {
    saveButtonIcon = <Check size={16} />;
  }

  return (
    <div className="flex items-center gap-3">
      {/* NEW SAVE BUTTON LOGIC */}
      {canSave && (
        <Button
          onClick={handleSaveClick}
          variant={isUnsaved ? "secondary" : "ghost"}
          className={cn(
            "!w-12 !px-0",
            isUnsaved &&
              "!text-blue-300 !border-blue-500/30 !bg-blue-500/10 hover:!bg-blue-500/20",
            (isSaved || isSaving) &&
              "!text-white/40 !bg-white/5 !border-white/10 cursor-not-allowed"
          )}
          icon={saveButtonIcon}
          isLoading={isSaving}
          disabled={!isUnsaved}
          aria-label="Save changes"
        />
      )}

      <Button
        onClick={handleShareClick}
        variant="ghost"
        className="!text-black !bg-white hover:!bg-white/90 min-w-[120px]"
        icon={<Share size={16} className="text-black" />}
      >
        {t("templates.editor.share")}
      </Button>

      <Button
        type="submit"
        variant="primary"
        className="min-w-[120px]"
        icon={<Zap size={16} />}
        isLoading={isScanning}
        disabled={!activeTemplateId || isScanning || !hasValidTargets}
        onClick={(e) => onScan(e)}
      >
        {t("templates.editor.scanNow")}
      </Button>
    </div>
  );
};
