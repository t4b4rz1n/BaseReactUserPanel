import { useState } from "react";

export const useTargetSelection = () => {
  const [targetType, setTargetType] = useState<"single" | "list">("single");
  const [urls, setUrls] = useState<string[]>([]);
  const [singleUrl, setSingleUrl] = useState("");

  const getTargets = () => {
    return targetType === "single" ? [singleUrl].filter(Boolean) : urls;
  };

  const hasValidTargets = () => {
    const targets = getTargets();
    return targets.length > 0;
  };

  return {
    targetType,
    setTargetType,
    urls,
    setUrls,
    singleUrl,
    setSingleUrl,
    getTargets,
    hasValidTargets,
  };
};