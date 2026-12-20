import { useMutation, useQueryClient } from "@tanstack/react-query";
import { renameCategory } from "../api/categories";

export const useRenameCategory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: renameCategory,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
    },
  });
};
