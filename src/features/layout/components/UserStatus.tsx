import { User } from "lucide-react";
import { useAuthStore } from "../../auth/store/auth.store";

const UserStatus = () => {
  const user = useAuthStore((state) => state.user);

  if (!user) {
    return null;
  }

  // This is a minimal version.
  // It no longer has a dropdown, just displays user info.
  return (
    <div className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-white/80 bg-white/5 border border-white/10 rounded-xl">
      <User className="h-4 w-4" />
      <span className="font-semibold truncate max-w-[150px]">{user.email}</span>
    </div>
  );
};

export default UserStatus;
