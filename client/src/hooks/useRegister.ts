import { useMutation } from "@tanstack/react-query";
import { register } from "../api/auth";

const useRegister = () =>
  useMutation({
    mutationFn: register,
  });

export default useRegister;
