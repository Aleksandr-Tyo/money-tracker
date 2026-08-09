"use client";
import React from "react";
import  { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {Card,CardContent,CardDescription,CardHeader,CardTitle,} from "@/components/ui/card"
import {Field,FieldDescription,FieldGroup,FieldLabel,} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { EyeOffIcon, EyeIcon } from "lucide-react";
import { useSignInMutation } from "../queries/UseSignIn.mutation";
import Link from "next/link";
import { useQueryClient } from "@tanstack/react-query";
import { AUTH_QUERY_KEYS } from "../queries/auth.query.keys";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { useRouter } from "next/navigation";

function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {

  const router = useRouter()

  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  })

  const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

  const queryClient = useQueryClient();

  const {
    mutate:signIn,
    isPending: isSigningIn
  } = useSignInMutation()

  const handleSubmit = (event:React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    setEmailError("");
    setPasswordError("");

    if(!emailRegex.test(formData.email)){
      setEmailError("Please enter a valid email address.")
      return
    }

    signIn(formData,{
      onSuccess: async (data)=>{
        console.log("Вход выполнен", data)
        await queryClient.invalidateQueries({
          queryKey:AUTH_QUERY_KEYS.user
        })

        router.push("/dashboard")
      },
      onError: (error) => {
        if (error.message === "Invalid login credentials") {
        setPasswordError("Incorrect email or password.");
        return;
        }

        setPasswordError(error.message);
      }
    })
  }

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader>
          <CardTitle>Login to your account</CardTitle>
          <CardDescription>
            Enter your email below to login to your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} noValidate>
            <fieldset disabled={isSigningIn}>
              <FieldGroup>
              <Field>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                  autoComplete="email"
                  aria-invalid={!!emailError}
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  value={formData.email}
                  onChange={(event)=>{
                    setEmailError("");
                    setFormData((prev)=>({
                      ...prev,
                      email:event.target.value
                    }))
                  }}
                  required
                />
                <FieldDescription
                  className={emailError ? "text-destructive" : ""}
                >
                  {emailError || "Enter your account email."}
                </FieldDescription>
              </Field>
              <Field>
                <div className="flex items-center">
                  <FieldLabel htmlFor="password">Password</FieldLabel>
                  <Link href="/forgot-password">
                    Forgot your password?
                  </Link>
                </div>
                <InputGroup>
                  <InputGroupInput
                    autoComplete="current-password"
                    aria-invalid={!!passwordError}
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={(event)=> {
                      setPasswordError("")
                      setFormData((prev)=>({
                        ...prev,
                        password:event.target.value
                      }))
                    }}
                    required 
                  />
                  <InputGroupAddon
                    align="inline-end"
                    onClick={()=>setShowPassword((prev)=> !prev)}
                    className="cursor-pointer">
                    {showPassword ? <EyeIcon size={18} /> : <EyeOffIcon size={18} />}
                  </InputGroupAddon>
                </InputGroup>
                <FieldDescription
                  className={passwordError ? "text-destructive" : ""}
                >
                  {passwordError || "Enter your account password."}
                </FieldDescription>
              </Field>
              <Field>
                <Button type="submit">
                  {isSigningIn ? "Signing in..." : "Login"}
                </Button>
                <Button variant="outline" type="button">
                  Login with Google
                </Button>
                <FieldDescription className="text-center">
                  Don&apos;t have an account?{" "}
                   <Link
                    href="/register"
                    className='"underline underline-offset-4 hover:no-underline"'
                    >
                      Sign up
                   </Link>
                </FieldDescription>
              </Field>
            </FieldGroup>
            </fieldset>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

export default LoginForm;
