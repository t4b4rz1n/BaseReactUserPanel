import { Eye, Trash2 } from "lucide-react";
import React, { useState } from "react";
import { TeamInterface } from "../types";
import Button from "../../../../../components/Button";
import Modal from "../../../../../components/Modal";

interface TeamActionModalProps {
  team: TeamInterface | null;
  isOpen: boolean;
  onClose: () => void;
  onView: (teamId: number) => void;
  onDelete: (teamId: string) => void;
  isDeleting: boolean;
}

const TeamActionModal: React.FC<TeamActionModalProps> = ({
  team,
  isOpen,
  onClose,
  onView,
  onDelete,
  isDeleting,
}) => {
  const [action, setAction] = useState<"view" | "delete" | null>(null);

  const handleAction = () => {
    if (!team) return;

    if (action === "view") {
      onView(team.id);
    } else if (action === "delete") {
      onDelete(team.id.toString());
    }
    onClose();
  };

  const resetAction = () => {
    setAction(null);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={() => {
        onClose();
        resetAction();
      }}
      title={action === "delete" ? "Delete Team" : "Team Actions"}
    >
      <div className="space-y-4">
        {!action ? (
          <div className="space-y-3">
            <Button
              onClick={() => setAction("view")}
              variant="secondary"
              icon={<Eye size={16} />}
              className="w-full"
            >
              View Team
            </Button>
            <Button
              onClick={() => setAction("delete")}
              variant="danger"
              icon={<Trash2 size={16} />}
              className="w-full"
            >
              Delete Team
            </Button>
          </div>
        ) : action === "delete" ? (
          <div className="space-y-4">
            <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4">
              <p className="text-white/80">
                Are you sure you want to delete <strong>{team?.name}</strong>?
                This action cannot be undone and will remove all team members
                and data.
              </p>
            </div>
            <div className="flex gap-3">
              <Button
                onClick={resetAction}
                variant="secondary"
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                onClick={handleAction}
                variant="danger"
                isLoading={isDeleting}
                className="flex-1"
              >
                Delete Team
              </Button>
            </div>
          </div>
        ) : (
          <div className="flex gap-3">
            <Button
              onClick={resetAction}
              variant="secondary"
              className="flex-1"
            >
              Cancel
            </Button>
            <Button onClick={handleAction} variant="primary" className="flex-1">
              View Team
            </Button>
          </div>
        )}
      </div>
    </Modal>
  );
};

export default TeamActionModal;
