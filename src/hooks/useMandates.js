import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";

export function useMandates() {
  return useQuery({
    queryKey: ["mandates"],
    queryFn: () => base44.entities.Mandate.list("-updated_date"),
    initialData: [],
  });
}

export function useMandate(id) {
  return useQuery({
    queryKey: ["mandate", id],
    queryFn: async () => {
      const results = await base44.entities.Mandate.list();
      return results.find(m => m.id === id) || null;
    },
    enabled: !!id,
  });
}

export function useCreateMandate() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data) => base44.entities.Mandate.create(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["mandates"] }),
  });
}

export function useUpdateMandate() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }) => base44.entities.Mandate.update(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ["mandates"] });
      queryClient.invalidateQueries({ queryKey: ["mandate", id] });
    },
  });
}