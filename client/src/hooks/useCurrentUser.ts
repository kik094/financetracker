import { useQuery } from "@tanstack/react-query";
import { getMe } from "../api/auth.ts";

const useCurrentUser = () =>
  useQuery({
    queryKey: ["me"],
    queryFn: getMe,
    enabled: Boolean(localStorage.getItem("token")),
    retry: false,
    staleTime: Infinity,
  });

export default useCurrentUser;
