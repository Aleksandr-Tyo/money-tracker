"use client";
import React, { useState } from 'react';
import { Button } from "@/components/ui/button"
import {Card,CardContent,CardDescription,CardHeader,CardTitle,} from "@/components/ui/card"
import {Field,FieldDescription,FieldGroup,FieldLabel,} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { EyeOffIcon, EyeIcon } from "lucide-react";
import { useSignUpMutation } from '../queries/UseSignUp.mutation';
import Link from 'next/link';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group';
import { useRouter } from 'next/navigation';

function RegisterForm({ ...props }: React.ComponentProps<typeof Card>) {

  const router = useRouter()

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");

  const emailRegex =
  /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
  const passwordRegex =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;


  const [formData,setFormData] = useState({
    fullName: "",
    email:"",
    password:"",
    confirmPassword:"",
  })

  const { mutate: signUp,isPending: isSigningUp, } = useSignUpMutation();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) =>{
    event.preventDefault();

    let hasError = false;

    setEmailError("");
    setPasswordError("");
    setConfirmPasswordError("");

    if(!emailRegex.test(formData.email)) {
       setEmailError("Please enter a valid email address.");
       hasError = true;
    }

    if(!passwordRegex.test(formData.password)){
      setPasswordError("Password must contain at least 8 characters, one uppercase letter, one lowercase letter, one number and one special character.")
      hasError = true;
    }

    if(formData.password !== formData.confirmPassword){
      setConfirmPasswordError("Passwords do not match");
      hasError = true;
    }

    console.log(emailRegex.test(formData.email));
console.log(formData.email);

if (hasError) return;
    
    signUp(
      {
        email: formData.email,
        password: formData.password,
        fullName: formData.fullName,
      },
      {
        onSuccess: (data) => {
          console.log("Успешная регистрация", data);
          router.push("/login");
        },
        onError: (error) => {
          setEmailError(error.message);
        },
      });
  }
  
  return (
    <Card {...props}>
      <CardHeader>
        <CardTitle>Create an account</CardTitle>
        <CardDescription>
          Enter your information below to create your account
        </CardDescription>
      </CardHeader>
      <CardContent>
          <form onSubmit={handleSubmit} noValidate>
            <fieldset disabled={isSigningUp}>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="name">Full Name</FieldLabel>
                <Input
                 autoComplete="name"
                 id="name" 
                 type="text" 
                 value={formData.fullName}
                 onChange={(event)=>{
                  setFormData((prev)=>({
                    ...prev,
                    fullName: event.target.value
                  }))
                 }}
                 placeholder="John Doe" 
                 required />
              </Field>
              <Field>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                  autoComplete="email"
                  aria-invalid={!!emailError}
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(event)=>{
                    setEmailError("")
                    setFormData((prev)=>({
                      ...prev,
                      email:event.target.value
                    }))
                  }}
                  placeholder="m@example.com"
                  required
                />
                <FieldDescription
                  className={emailError ? "text-destructive" : ""}
                >
                  {emailError || "We'll use this to contact you. We will not share your email with anyone else."}
                </FieldDescription>
              </Field>
              <Field>
                <FieldLabel htmlFor="password">Password</FieldLabel>
                <InputGroup>
                  <InputGroupInput
                    autoComplete="new-password"
                    aria-invalid={!!passwordError}
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={(event) => {
                      setPasswordError("")
                      setFormData((prev) => ({
                        ...prev,
                        password: event.target.value,
                      }))
                    }}
                    required
                  />

                  <InputGroupAddon
                    align="inline-end"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="cursor-pointer"
                  >
                    {showPassword ? <EyeIcon size={18} /> : <EyeOffIcon size={18} />}
                  </InputGroupAddon>
                </InputGroup>
                <FieldDescription
                  className={passwordError ? "text-destructive" : ""}
                >
                  {passwordError || "Must be at least 8 characters long."}
                </FieldDescription>
              </Field>
              <Field >
                <FieldLabel htmlFor="confirm-password">
                  Confirm Password
                </FieldLabel>
                <InputGroup>
                <InputGroupInput
                  autoComplete="new-password"
                  aria-invalid={!!confirmPasswordError}
                  id="confirm-password"
                  type={showConfirmPassword ? "text": 'password'}
                  value={formData.confirmPassword}
                  onChange={(event) => {
                    setConfirmPasswordError("")
                    setFormData((prev)=>({
                      ...prev,
                      confirmPassword: event.target.value
                    }))
                  }}
                required
                />
                <InputGroupAddon
                    align="inline-end"
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                    className="cursor-pointer"
                  >
                    {showConfirmPassword ? <EyeIcon size={18} /> : <EyeOffIcon size={18} />}
                  </InputGroupAddon>
                
                </InputGroup>
                
                <FieldDescription
                  className={confirmPasswordError ? "text-destructive" : ""}
                >
                  {confirmPasswordError || "Please confirm your password."}
                </FieldDescription>
              </Field>
              <FieldGroup>
                <Field>
                  <Button type="submit">
                      {isSigningUp ? "Creating..." : "Create Account"}
                  </Button>
                  <Button variant="outline" type="button">
                    Sign up with Google
                  </Button>
                  <FieldDescription className="px-6 text-center">
                    Already have an account?{" "}
                    <Link
                      href="/login"
                      className='"underline underline-offset-4 hover:no-underline"'>
                        Sign in
                    </Link>
                  </FieldDescription>
                </Field>
              </FieldGroup>
            </FieldGroup>
            </fieldset>
          </form>
      </CardContent>
    </Card>
  )
}

export default RegisterForm;
