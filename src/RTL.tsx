import React, { useEffect } from "react";

export function RTL({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const lang = localStorage.getItem("lang") || "fa";
    const direction = lang === "fa" ? "rtl" : "ltr";

    document.documentElement.setAttribute("dir", direction);
    document.documentElement.setAttribute("lang", lang);
  }, []);

  return <>{children}</>;
}
