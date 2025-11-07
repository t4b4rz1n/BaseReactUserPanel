// src/features/templates/api/templates.api.ts
import { ApiService } from "../../../core/api/apiService";
import {
  MyTemplate,
  ScanCreateResponse,
  Template,
  TemplateFolderStructure,
} from "../types/templates.types";

export const templatesApi = {
  // GET request for the root folder structure OR for searching via URL params
  searchTemplates: (search?: string, tags?: string) => {
    return ApiService.get<TemplateFolderStructure>(
      "panel/templates/folder-structure/",
      {
        params: { search, tags }, // This will be converted to ?search=...&tags=...
      }
    );
  },

  // POST request for fetching a specific sub-folder's content
  getFolderContent: (path: string) => {
    return ApiService.post<TemplateFolderStructure>(
      "panel/templates/folder-structure/",
      { folder_path: path }
    );
  },

  getMyTemplates: (page: number = 1) =>
    ApiService.getList<MyTemplate[]>("panel/my-templates/", {
      params: { page },
    }),

  getTemplateContent: (templateId: string) =>
    ApiService.get<Template>(`panel/templates/${templateId}/`),

  createTemplate: (content: string, name?: string) =>
    ApiService.post<{ id: number }>("panel/my-templates/", { content, name }),

  updateTemplate: (templateId: string, content: string) =>
    ApiService.patch(`panel/my-templates/${templateId}/`, { content }),

  deleteTemplate: (templateId: string) =>
    ApiService.delete(`panel/my-templates/${templateId}/`),

  createOneTimeScan: (templateId: string, urls: string[]) =>
    ApiService.post<ScanCreateResponse>("panel/scans/one-template-scan/", {
      template_id: templateId,
      urls,
    }),
};
