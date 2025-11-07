import {
  useMutation,
  useQuery,
  useQueryClient,
  keepPreviousData,
} from "@tanstack/react-query";
import { useState, useEffect } from "react";
import { useAlert } from "../../../components/CustomizedSnackbar";
import { useDebounce } from "../../../hooks/useDebounce";
import { templatesApi } from "../api/templates.api";
import { useTemplatesStore } from "../store/templates.store";

interface UseTemplatesOptions {
  onTemplateCreated?: (templateId: string) => void;
  onTemplateDeleted?: (templateId: string) => void;
  onScanStarted?: (scanId: string, historyId: string) => void;
}

export const useTemplates = (options: UseTemplatesOptions = {}) => {
  const { onTemplateCreated, onTemplateDeleted, onScanStarted } = options;
  const queryClient = useQueryClient();
  const {
    activeTemplateId,
    setActiveTemplateId,
    searchQuery,
    tagQuery,
    addTab,
    closeTab,
  } = useTemplatesStore();
  const setSnackbar = useAlert((state) => state.setSnackbar);

  const [myTemplatesPage, setMyTemplatesPage] = useState(1);
  const debouncedSearch = useDebounce(searchQuery, 500);
  const debouncedTags = useDebounce(tagQuery, 500);

  const invalidateMyTemplates = () =>
    queryClient.invalidateQueries({ queryKey: ["myTemplates"] });

  const {
    data: myTemplates,
    isLoading: isLoadingMyTemplates,
    isError: isErrorMyTemplates,
    error: errorMyTemplates,
  } = useQuery({
    queryKey: ["myTemplates", myTemplatesPage],
    queryFn: () => templatesApi.getMyTemplates(myTemplatesPage),
    select: (res) => res.data,
    placeholderData: keepPreviousData,
  });

  const {
    data: publicTemplates,
    isLoading: isLoadingPublic,
    isError: isErrorPublic,
    error: errorPublic,
  } = useQuery({
    queryKey: ["publicTemplates", debouncedSearch, debouncedTags],
    queryFn: () => templatesApi.searchTemplates(debouncedSearch, debouncedTags),
    select: (res) => res.data,
  });

  const {
    data: activeTemplateContent,
    isLoading: isLoadingTemplateContent,
    isError: isErrorTemplateContent,
    error: errorTemplateContent,
  } = useQuery({
    queryKey: ["templateContent", activeTemplateId],
    queryFn: () => templatesApi.getTemplateContent(activeTemplateId!),
    enabled: !!activeTemplateId,
    select: (res) => res.data,
  });

  useEffect(() => {
    if (isErrorMyTemplates && errorMyTemplates) {
      setSnackbar({
        open: true,
        message: "Failed to load my templates.",
        severity: "error",
      });
    }
  }, [isErrorMyTemplates, errorMyTemplates, setSnackbar]);

  useEffect(() => {
    if (isErrorPublic && errorPublic) {
      setSnackbar({
        open: true,
        message: "Failed to load public templates.",
        severity: "error",
      });
    }
  }, [isErrorPublic, errorPublic, setSnackbar]);

  useEffect(() => {
    if (isErrorTemplateContent && errorTemplateContent) {
      setSnackbar({
        open: true,
        message: "Failed to load template content.",
        severity: "error",
      });
    }
  }, [isErrorTemplateContent, errorTemplateContent, setSnackbar]);

  const createTemplateMutation = useMutation({
    mutationFn: (data: { content: string; name?: string }) =>
      templatesApi.createTemplate(data.content, data.name),
    //
    // THIS IS THE FIX (Part 1):
    // Make onSuccess async and await the invalidation.
    //
    onSuccess: async (res, variables) => {
      setSnackbar({
        open: true,
        message: "Template created!",
        severity: "success",
      });

      // Wait for refetch to complete
      await invalidateMyTemplates();

      const newId = res.data.id.toString();
      const templateName = variables.name || `Template ${newId}`;

      addTab({
        id: newId,
        name: templateName,
      });

      setActiveTemplateId(newId);
      onTemplateCreated?.(newId); // This now runs AFTER refetch
    },
    onError: (err: any) =>
      setSnackbar({
        open: true,
        message: err.message || "Creation failed",
        severity: "error",
      }),
  });

  const updateTemplateMutation = useMutation({
    mutationFn: (data: { id: string; content: string }) =>
      templatesApi.updateTemplate(data.id, data.content),
    onSuccess: async (_, variables) => {
      setSnackbar({
        open: true,
        message: "Template saved!",
        severity: "success",
      });
      // Invalidate and wait for the content query to be fresh
      await queryClient.invalidateQueries({
        queryKey: ["templateContent", variables.id],
      });
      // Invalidate the list query (no need to wait)
      invalidateMyTemplates();
    },
    onError: (err: any) =>
      setSnackbar({
        open: true,
        message: err.message || "Save failed",
        severity: "error",
      }),
  });

  const deleteTemplateMutation = useMutation({
    mutationFn: (id: string) => templatesApi.deleteTemplate(id),
    onSuccess: async (_, deletedId) => {
      setSnackbar({
        open: true,
        message: "Template deleted.",
        severity: "success",
      });

      // Wait for the refetch to complete before proceeding
      await queryClient.invalidateQueries({ queryKey: ["myTemplates"] });
      await queryClient.invalidateQueries({ queryKey: ["folderContent"] });

      // Now close the tab
      closeTab(deletedId);

      // And finally, call the callback which closes the modal
      onTemplateDeleted?.(deletedId);
    },
    onError: (err: any) =>
      setSnackbar({
        open: true,
        message: err.message || "Delete failed",
        severity: "error",
      }),
  });

  const scanMutation = useMutation({
    mutationFn: (data: { templateId: string; urls: string[] }) =>
      templatesApi.createOneTimeScan(data.templateId, data.urls),
    onSuccess: (response) => {
      setSnackbar({
        open: true,
        message: "Scan started!",
        severity: "success",
      });
      const { scan_id, scan_history_id } = response.data;
      onScanStarted?.(scan_id.toString(), scan_history_id.toString());
    },
    onError: (err: any) =>
      setSnackbar({
        open: true,
        message: err.message || "Scan failed",
        severity: "error",
      }),
  });

  return {
    myTemplates,
    publicTemplates,
    activeTemplateContent,
    isLoading: isLoadingMyTemplates || isLoadingPublic,
    isLoadingTemplateContent,
    createTemplate: createTemplateMutation.mutate,
    isCreating: createTemplateMutation.isPending,
    updateTemplate: updateTemplateMutation.mutate,
    updateTemplateMutation,
    isUpdating: updateTemplateMutation.isPending,
    deleteTemplate: deleteTemplateMutation.mutate,
    isDeleting: deleteTemplateMutation.isPending,
    startScan: scanMutation.mutate,
    isScanning: scanMutation.isPending,
    myTemplatesPage,
    setMyTemplatesPage,
  };
};
