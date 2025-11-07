import { useMutation, useQuery } from "@tanstack/react-query";
import { useAuthApi } from "../api/auth.api";
import { GitHubGetEndpointResponse } from "../types/auth.types";

export const useGithub = () => {
  const { getGithubEndpoint } = useAuthApi();

  return useQuery<GitHubGetEndpointResponse, Error>({
    queryKey: ["github"],
    queryFn: async () => {
      const response = await getGithubEndpoint();
      return response;
    },
    enabled: false,
  });
};

export const useGithubLogin = () => {
  const { getGithubEndpoint } = useAuthApi();

  return useMutation<void, Error>({
    mutationFn: async () => {
      try {
        const response = await getGithubEndpoint();
        if (!response?.url) {
          throw new Error("Failed to get GitHub OAuth URL");
        }
        // Redirect to GitHub OAuth
        window.location.href = response.url;
      } catch (error) {
        console.error("GitHub login error:", error);
        throw error instanceof Error
          ? error
          : new Error("Failed to initiate GitHub login");
      }
    },
  });
};
