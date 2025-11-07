import { useNavigate } from "react-router-dom";
import { homeApi } from "../api/home.api";

export const useQuickAssetCreate = () => {
  const navigate = useNavigate();

  const createQuickAsset = async (domain: string) => {
    try {
      const { data: assetRes } = await homeApi.createAsset({
        name: domain,
        root_domain: domain,
      });

      const { data: enumerationsRes } = await homeApi.createEnumeration({
        asset_group: assetRes.id,
        enumeration_ports: "100",
        enumeration_custom_ports: "",
      });

      navigate(
        `/assets/${assetRes.id}/loading?asset_name=${assetRes.name}&enumeration_id=${enumerationsRes.id}&history_id=${enumerationsRes.enumeration_history_id}`
      );

      return { success: true };
    } catch (error) {
      console.error("Failed to create quick asset:", error);
      navigate("/");
      return { success: false, error };
    }
  };

  return { createQuickAsset };
};
