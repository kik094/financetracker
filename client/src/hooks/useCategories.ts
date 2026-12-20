import { useQuery } from "@tanstack/react-query";
import { getCategories } from "../api/categories";

const useCategories = () =>
  useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
  });

export default useCategories;
