import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";

export function useMandateDocuments(mandateId) {
  return useQuery({
    queryKey: ["mandate-documents", mandateId],
    queryFn: () => base44.entities.MandateDocument.filter({ mandate_id: mandateId }, "-created_date"),
    enabled: !!mandateId,
    initialData: [],
  });
}

export function useUploadDocument() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ mandateId, file }) => {
      // 1. Create a "uploading" record
      const doc = await base44.entities.MandateDocument.create({
        mandate_id: mandateId,
        name: file.name,
        file_type: file.name.split(".").pop().toLowerCase(),
        size_kb: Math.round(file.size / 1024),
        status: "uploading",
      });

      // 2. Upload the actual file
      const { file_url } = await base44.integrations.Core.UploadFile({ file });

      // 3. Update record to "extracting"
      await base44.entities.MandateDocument.update(doc.id, { file_url, status: "extracting" });

      // 4. Extract data with AI
      const extraction = await base44.integrations.Core.ExtractDataFromUploadedFile({
        file_url,
        json_schema: {
          type: "object",
          properties: {
            items: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  field: { type: "string" },
                  value: { type: "string" },
                  page: { type: "string" },
                  confidence: { type: "number" },
                },
              },
            },
          },
        },
      });

      const extractedItems = extraction?.output?.items || [];

      // 5. Update record to "done" with extracted data
      return base44.entities.MandateDocument.update(doc.id, {
        status: "done",
        extracted_count: extractedItems.length,
        extracted_items: extractedItems,
      });
    },
    onSuccess: (_, { mandateId }) => {
      queryClient.invalidateQueries({ queryKey: ["mandate-documents", mandateId] });
    },
  });
}

export function useDeleteDocument() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ docId }) => base44.entities.MandateDocument.delete(docId),
    onSuccess: (_, { mandateId }) => {
      queryClient.invalidateQueries({ queryKey: ["mandate-documents", mandateId] });
    },
  });
}