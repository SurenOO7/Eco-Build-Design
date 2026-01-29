import { useQuery } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import { z } from "zod";

// Explicitly type the response based on the schema and route definition
// The api definition uses z.custom, so we infer from the Zod schema if possible or define manually matching the DB schema
import { type Project } from "@shared/schema";

export function useProjects() {
  return useQuery({
    queryKey: [api.projects.list.path],
    queryFn: async () => {
      const res = await fetch(api.projects.list.path);
      if (!res.ok) throw new Error("Failed to fetch projects");
      const data = await res.json();
      // Using the schema validation from routes if available, or basic cast
      // api.projects.list.responses[200] is z.array(...)
      return api.projects.list.responses[200].parse(data) as Project[];
    },
  });
}

export function useProject(id: number) {
  return useQuery({
    queryKey: [api.projects.get.path, id],
    queryFn: async () => {
      // Using buildUrl helper from shared/routes
      const url = buildUrl(api.projects.get.path, { id });
      const res = await fetch(url);
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch project");
      const data = await res.json();
      return api.projects.get.responses[200].parse(data) as Project;
    },
    enabled: !!id && !isNaN(id),
  });
}
