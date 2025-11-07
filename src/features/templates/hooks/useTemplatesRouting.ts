import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useTemplatesStore } from "../store/templates.store";

export const useTemplatesRouting = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { activeTemplateId, setActiveTemplateId } = useTemplatesStore();

  // Sync URL with active template
  useEffect(() => {
    const templateIdFromUrl = searchParams.get("templateID");
    if (!activeTemplateId && templateIdFromUrl) {
      setSearchParams({});
      navigate("/templates");
      return;
    }

    if (templateIdFromUrl && templateIdFromUrl !== activeTemplateId) {
      setActiveTemplateId(templateIdFromUrl);
    } else if (!templateIdFromUrl && activeTemplateId) {
      setActiveTemplateId(null);
      setSearchParams({});
    } else if (
      !templateIdFromUrl &&
      !activeTemplateId &&
      searchParams.size > 0
    ) {
      setSearchParams({});
      navigate("/templates");
    }
  }, [
    searchParams,
    activeTemplateId,
    setActiveTemplateId,
    setSearchParams,
    navigate,
  ]);

  const navigateToTemplate = (templateId: string) => {
    setSearchParams({ templateID: templateId });
  };

  const navigateToTemplates = () => {
    setSearchParams({});
    navigate("/templates");
  };

  const navigateToScan = (scanId: string, historyId: string) => {
    navigate(`/scans/${scanId}/loading?historyID=${historyId}`);
  };

  return {
    navigateToTemplate,
    navigateToTemplates,
    navigateToScan,
  };
};