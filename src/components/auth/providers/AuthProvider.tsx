"use client";

import { ReactNode } from "react";
import { UseUserQuery } from "../queries/useUserQuery";
import { Spinner } from "@/components/ui/spinner";

export default function AuthProvider({children }:{children:ReactNode})
{
    const {data,isLoading} = UseUserQuery()
    console.log(data)
    if(isLoading){
        return (
              <div className="flex min-h-screen items-center justify-center">
                <Spinner className="h-8 w-8" />
              </div>
        )
    }
    return <>{children}</>
}