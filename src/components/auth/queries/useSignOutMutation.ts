import { useMutation } from "@tanstack/react-query"
import { AUTH_QUERY_KEYS } from "./auth.query.keys"
import { authApi } from "../api/auth.api"

export const useSignOutMutation = () =>{
    return useMutation({
        mutationKey: AUTH_QUERY_KEYS.signOut,
        mutationFn: authApi.signOut,
    })
}
