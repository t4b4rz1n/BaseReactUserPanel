import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Home, Shield, Database, FileText, Users } from "lucide-react";

interface SectionsLinkProps {
  onLinkClick: () => void;
}

const SectionsLink = ({ onLinkClick }: SectionsLinkProps) => {
  const location = useLocation();
  const { t } = useTranslation("layout");

  const sectionNames: string[] = t("AppbarComponent.SectionNames", {
    returnObjects: true,
  });
  const sections = [
    { href: "/", name: sectionNames[0], icon: <Home size={18} /> },
    { href: "/scans", name: sectionNames[1], icon: <Shield size={18} /> },
    { href: "/assets", name: sectionNames[2], icon: <Database size={18} /> },
    { href: "/templates", name: sectionNames[3], icon: <FileText size={18} /> },
    { href: "/workers", name: sectionNames[4], icon: <Users size={18} /> },
  ];

  const isSectionActive = (href: string) =>
    href === "/"
      ? location.pathname === href
      : location.pathname.startsWith(href);

  return (
    <div className="flex flex-col lg:flex-row items-center gap-2">
      {sections.map((section) => {
        const isActive = isSectionActive(section.href);
        return (
          <Link to={section.href} key={section.href} onClick={onLinkClick}>
            <motion.div
              className="relative px-4 py-2 rounded-full cursor-pointer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              animate={{ color: isActive ? "#000" : "#E5E7EB" }}
              transition={{ duration: 0.3 }}
            >
              {isActive && (
                <motion.div
                  className="absolute inset-0 bg-zinc-100 rounded-full z-0"
                  layoutId="activeSectionPill"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
              {!isActive && (
                <motion.div
                  className="absolute inset-0 bg-white/10 rounded-full z-0 opacity-0"
                  whileHover={{ opacity: 1 }}
                />
              )}
              <div className="relative z-10 flex items-center gap-2">
                {section.icon}
                <span className="hidden lg:inline text-sm font-medium">
                  {section.name}
                </span>
              </div>
            </motion.div>
          </Link>
        );
      })}
    </div>
  );
};

export default SectionsLink;
