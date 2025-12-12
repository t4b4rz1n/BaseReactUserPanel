import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuthStore } from "../../auth/store/auth.store";
import Actions from "./Actions";
import UserStatus from "./UserStatus";

const Appbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const closeMenu = () => setIsOpen(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const logoElement = (
    <Link to="/" className="group flex items-center" onClick={closeMenu}>
      <motion.div
        className="relative w-12 h-12 flex items-center justify-center"
        whileHover={{ scale: 1.1, rotate: -10 }}
        whileTap={{ scale: 0.9, rotate: 10 }}
        transition={{ type: "spring", stiffness: 400, damping: 15 }}
      >
        <motion.div className="absolute inset-0 bg-white/10 rounded-full blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="w-10 h-10 rounded-full bg-zinc-800/80 border border-zinc-700 flex items-center justify-center shadow-lg">
          <img
            src="/images/logo.png"
            alt="Logo" // t("...") removed
            className="w-6 h-6 transition-transform duration-300 group-hover:scale-110"
          />
        </div>
      </motion.div>
    </Link>
  );

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.25, 1, 0.5, 1] }}
        className={`fixed left-1/2 transform -translate-x-1/2 z-50 transition-all duration-500 ease-in-out
          w-[calc(100%-2rem)] max-w-7xl top-4 rounded-2xl
          ${
            isScrolled
              ? "bg-zinc-900/80 backdrop-blur-xl border-zinc-700/80 shadow-2xl"
              : "bg-zinc-900/50 backdrop-blur-lg border-zinc-700/50 shadow-lg"
          }
        `}
      >
        <div className="relative flex items-center justify-between w-full px-4 sm:px-6 py-3">
          <div className="flex items-center space-x-4">
            {logoElement}
            {isAuthenticated && (
              <div className="hidden sm:block">
                <UserStatus />
              </div>
            )}
          </div>

          {/* SectionsLink navigation removed from here */}

          <div className="hidden sm:flex items-center">
            <Actions />
          </div>

          <div className="sm:hidden">
            <motion.button
              onClick={() => setIsOpen(!isOpen)}
              className="relative p-2 text-zinc-300 hover:text-white transition-colors"
              whileTap={{ scale: 0.9 }}
              aria-label="Toggle Menu" // t("...") removed
            >
              <AnimatePresence initial={false} mode="wait">
                <motion.div
                  key={isOpen ? "close" : "menu"}
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {isOpen ? <X size={24} /> : <Menu size={24} />}
                </motion.div>
              </AnimatePresence>
            </motion.button>
          </div>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="sm:hidden overflow-hidden border-t border-zinc-800"
            >
              <div className="pt-4 pb-6 px-4 space-y-6 flex flex-col items-center">
                {/* SectionsLink navigation removed from here */}
                <div className="flex flex-col items-center space-y-4">
                  <Actions />
                  {isAuthenticated && <UserStatus />}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* This spacer pushes content down below the fixed header */}
      <div className="h-24" />
    </>
  );
};

export default Appbar;
