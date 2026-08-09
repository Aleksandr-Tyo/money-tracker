import { useMutation } from "@tanstack/react-query"
import { authApi } from "../api/auth.api";
import { AUTH_QUERY_KEYS } from "./auth.query.keys";

export const useSignUpMutation = () => {
    return useMutation({
        mutationKey: AUTH_QUERY_KEYS.signUp,
        mutationFn: authApi.signUp
    })
}