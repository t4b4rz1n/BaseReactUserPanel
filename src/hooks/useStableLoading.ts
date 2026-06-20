import { useState, useEffect } from "react";

export const useStableLoading = (
  loadingStates: boolean[],
  delay: number = 300
) => {
  const [isStableLoading, setIsStableLoading] = useState(true);
  const [previousLoading, setPreviousLoading] = useState(true);

  const isCurrentlyLoading = loadingStates.some((state) => state);

  useEffect(() => {
    if (!isCurrentlyLoading && previousLoading) {
      const timer = setTimeout(() => {
        setIsStableLoading(false);
      }, delay);

      return () => clearTimeout(timer);
    }

    if (isCurrentlyLoading && !previousLoading) {
      setIsStableLoading(true);
    }

    setPreviousLoading(isCurrentlyLoading);
  }, [isCurrentlyLoading, previousLoading, delay]);

  return isStableLoading;
};
