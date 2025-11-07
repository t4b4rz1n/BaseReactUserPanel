import { AnimatePresence, motion } from "framer-motion";
import { LogOut, User } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useAuthStore } from "../../auth/store/auth.store";

const Actions = () => {
  const user = useAuthStore((state) => state.user);
  const clearAuth = useAuthStore((state) => state.clearAuth);

  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const handleLogout = () => {
    clearAuth();
    setIsOpen(false);
  };

  const handleToggle = () => setIsOpen(!isOpen);
  const handleClose = () => setIsOpen(false);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        handleClose();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const userAvatarButton = (
    <motion.button
      onClick={handleToggle}
      className="relative w-10 h-10 rounded-full bg-zinc-800 border border-zinc-700 hover:border-zinc-500 transition-colors"
      whileTap={{ scale: 0.9 }}
    >
      {user?.profile_image ? (
        <img
          src={user?.profile_image || ""}
          alt="User Profile"
          className="w-full h-full object-cover rounded-full"
        />
      ) : (
        <User className="m-auto h-full" />
      )}
    </motion.button>
  );

  return (
    <div className="flex items-center gap-3 sm:gap-4 text-zinc-200">
      {user ? (
        <>
          <div className="relative" ref={menuRef}>
            {userAvatarButton}

            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="absolute top-full right-0 mt-2 w-72 origin-top-right bg-zinc-900/85 backdrop-blur-lg border border-white/10 rounded-2xl shadow-2xl z-50"
                >
                  <div className="p-2 space-y-1">
                    <button
                      onClick={handleLogout}
                      className="w-full text-left p-3 rounded-lg flex items-center gap-3 text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-colors"
                    >
                      <LogOut size={18} />
                      <span>Logout</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </>
      ) : (
        <motion.div
          className="flex items-center gap-3"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <Link to="/auth/sign-up">
            <motion.button
              className="px-4 py-2 text-sm font-medium rounded-full text-zinc-200 bg-zinc-800 border border-zinc-700 hover:bg-zinc-700 hover:border-zinc-600 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Sign Up
            </motion.button>
          </Link>
          <Link to="/auth/sign-in">
            <motion.button
              className="px-4 py-2 text-sm font-semibold rounded-full bg-white text-black"
              whileHover={{
                scale: 1.05,
                boxShadow: "0px 0px 12px rgba(255,255,255,0.4)",
              }}
              whileTap={{ scale: 0.95 }}
            >
              Login
            </motion.button>
          </Link>
        </motion.div>
      )}
    </div>
  );
};

export default Actions;
