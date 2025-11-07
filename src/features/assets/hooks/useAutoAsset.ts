import { useEffect, useMemo } from "react";

import { useNavigate } from "react-router-dom";

import { useAssetGroups } from "./useAssetGroups";
import { useAlert } from "../../../components/CustomizedSnackbar";

import { CreateAssetGroupData } from "../types/assets.types";

import { parseAssetData } from "../utils/parseAssetData";
import getUniqueKey from "../../../core/utils/getUniqueKey";

const findDeliveredUrlCookie = () => {
  const urlCookie = document.cookie
    .split(";")
    .find((cookie) => cookie.includes("url="));

  if (!urlCookie) return null;

  return urlCookie.split("=")[1];
};

export const cleanDeliveredUrlCookieUp = () => {
  if (findDeliveredUrlCookie()) document.cookie = "url=; max-age=0; path=/";
};

export const useDeliveredUrlDetection = () => {
  const navigate = useNavigate();
  const urlCookie = findDeliveredUrlCookie();
  const setSnackbar = useAlert((state) => state.setSnackbar);

  useEffect(() => {
    if (urlCookie) {
      setSnackbar({
        message: "Delivered URL Detected! redirecting...",
        open: true,
        severity: "info",
        loading: true,
      });

      setTimeout(() => {
        navigate("/assets/groups");
      }, 2000);
    }
  }, []);
};

export const useAutoAssetCreation = () => {
  const setSnackbar = useAlert((state) => state.setSnackbar);
  const { createAssetGroup } = useAssetGroups();

  const deliveredUrl = useMemo(findDeliveredUrlCookie, []);

  if (deliveredUrl)
    setSnackbar({
      message: "Automatic Asset is being created!",
      open: true,
      severity: "info",
      loading: true,
    });

  // gather asset-create payload
  const autoAssetInfo: CreateAssetGroupData = useMemo(
    () => ({
      name: `auto-asset-${getUniqueKey().slice(0, 8)}`,
      root_domains: deliveredUrl || "",
      scan_frequency: "none",
    }),
    [] // eslint-disable-line
  );
  const submitData = useMemo(
    () => parseAssetData(autoAssetInfo),
    [autoAssetInfo]
  );

  useEffect(() => {
    if (!deliveredUrl) return;

    createAssetGroup(submitData);
  }, []); // eslint-disable-line
};
