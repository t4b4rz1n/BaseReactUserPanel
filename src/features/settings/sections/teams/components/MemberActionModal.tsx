// settings/sections/teams/components/MemberActionModal.tsx
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { TeamMemberInterface } from "../types";
import Button from "../../../../../components/Button";
import Modal from "../../../../../components/Modal";
import Select from "../../../../../components/Select";
import { useAuthStore } from "../../../../auth/store/auth.store";

interface MemberActionModalProps {
  member: TeamMemberInterface | null;
  isOpen: boolean;
  onClose: () => void;
  onRemove?: (memberId: number) => void;
  onChangeRole?: (memberId: number, role: string) => void;
  isRemoving?: boolean;
  isChangingRole?: boolean;
  mode: "remove" | "role";
}

const MemberActionModal: React.FC<MemberActionModalProps> = ({
  member,
  isOpen,
  onClose,
  onRemove,
  onChangeRole,
  isRemoving = false,
  isChangingRole = false,
  mode,
}) => {
  const { t } = useTranslation("settings");
  const [selectedRole, setSelectedRole] = useState("");
  const user = useAuthStore((state) => state.user);
  const isCurrentUser = user?.username === member?.user.username;

  const handleRemove = () => {
    if (!member || !onRemove) return;
    onRemove(member.id);
    onClose();
  };

  const handleChangeRole = () => {
    if (!member || !onChangeRole || !selectedRole) return;
    onChangeRole(member.id, selectedRole);
    onClose();
  };

  const roleOptions = [
    { value: "", label: t("settings.teams.chooseRole"), disabled: true },
    { value: "admin", label: t("settings.teams.admin") },
    { value: "user", label: t("settings.teams.user") },
  ];

  if (mode === "remove") {
    const title = isCurrentUser
      ? t("settings.teams.leave")
      : t("settings.teams.removeMember");
    const confirmationText = isCurrentUser
      ? t("settings.teams.confirmLeave")
      : t("settings.teams.confirmRemove", { username: member?.user.username });

    return (
      <Modal isOpen={isOpen} onClose={onClose} title={title}>
        <div className="space-y-4">
          <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4">
            <p className="text-white/80">{confirmationText}</p>
          </div>
          <div className="flex gap-3">
            <Button onClick={onClose} variant="secondary" className="flex-1">
              {t("settings.common.cancel")}
            </Button>
            <Button
              onClick={handleRemove}
              variant="danger"
              isLoading={isRemoving}
              className="flex-1"
            >
              {title}
            </Button>
          </div>
        </div>
      </Modal>
    );
  }

  // mode === 'role'
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={t("settings.teams.changeRole")}
    >
      <div className="space-y-4">
        <Select
          label={t("settings.teams.selectRole")}
          value={selectedRole}
          onChange={(e) => setSelectedRole(e.target.value)}
          options={roleOptions}
        />
        <div className="flex gap-3">
          <Button onClick={onClose} variant="secondary" className="flex-1">
            {t("settings.common.cancel")}
          </Button>
          <Button
            onClick={handleChangeRole}
            variant="primary"
            isLoading={isChangingRole}
            disabled={!selectedRole}
            className="flex-1"
          >
            {t("settings.teams.changeRole")}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default MemberActionModal;
