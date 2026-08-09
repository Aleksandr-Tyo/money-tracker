import { useQuery } from "@tanstack/react-query"
import { AUTH_QUERY_KEYS } from "./auth.query.keys"
import { authApi } from "../api/auth.api"


export const UseUserQuery = ()=> {
    return useQuery({
        queryKey:AUTH_QUERY_KEYS.user,
        queryFn:authApi.getUser
    })
}