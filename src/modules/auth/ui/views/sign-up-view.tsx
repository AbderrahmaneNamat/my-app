"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import * as z from "zod";
import { useState } from "react";

import { Button } from "@/components/ui/button";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupText,
  InputGroupTextarea,
} from "@/components/ui/input-group";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import { Alert, AlertTitle } from "@/components/ui/alert";
import { OctagonAlertIcon } from "lucide-react";
import path from "path";

const signInSocial = async (provider:"github" | "google") => {
    const data = await authClient.signIn.social({
        provider: provider,
        callbackURL:"/"
    })
}
const formSchema = z.object({
  name:z.string().min(3,"Invalid name, min length is 3"),
  email: z.string().email(),
  password: z.string().min(6, "Invalid Password,min length must be 6 "),
  confirmPassword: z.string().min(6, "Invalid Password,min length must bes 6"),

}).refine((data)=> data.password === data.confirmPassword,{
    message:"Passwords do not match",
    path:["confirmPassword"]
});

export const SignUpView = () => {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name:"",
      email: "",
      password: "",
      confirmPassword:""
    },
  });

  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  function onSubmit(data: z.infer<typeof formSchema>) {
    setPending(true);
    setError(null);
    authClient.signUp.email(
      {
        name:data.name,
        email: data.email,
        password: data.password,
        callbackURL:"/"
      },
      {
        onSuccess: () => {
          setPending(false);
        },
        onError: ({ error }) => {
          setPending(false);

          setError(error?.message);
        },
      },
    );
  }

  return (
    <div>
      <Card className="border grid  md:grid-cols-2">
        <div className="flex flex-col gap-7  p-2 border-r">
          <CardHeader className="flex flex-col justify-center items-center">
            <CardTitle className="text-2xl">Welcome To The Future</CardTitle>

            <CardDescription>Create  your account</CardDescription>
          </CardHeader>
          <CardContent>
            <form id="form-register" onSubmit={form.handleSubmit(onSubmit)}>
              <FieldGroup>
                <Controller
                  name="name"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="form-rhf-demo-title">
                        Username
                      </FieldLabel>
                      <Input
                        {...field}
                        id="username"
                        aria-invalid={fieldState.invalid}
                        placeholder="username"
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
                <Controller
                  name="email"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="email">
                        Email
                      </FieldLabel>
                      <Input
                        {...field}
                        id="email"
                        aria-invalid={fieldState.invalid}
                        placeholder="m@example.com"
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
                <Controller
                  name="password"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="password">Password</FieldLabel>
                      <Input
                        {...field}
                        id="password"
                        aria-invalid={fieldState.invalid}
                        placeholder="******"
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
                <Controller
                  name="confirmPassword"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="password">Confirm Password</FieldLabel>
                      <Input
                        {...field}
                        id="password"
                        aria-invalid={fieldState.invalid}
                        placeholder="******"
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
              </FieldGroup>
            </form>
          </CardContent>
          {!!error && (
            <Alert className="bg-destructive/15 border-none">
              <OctagonAlertIcon className="h-4 w-4 text-destructive!" />
              <AlertTitle>{error}</AlertTitle>
            </Alert>
          )}
          <Field>
            <Button
              className="cursor-pointer"
              disabled={pending}
              type="submit"
              form="form-register"
            >
              Sign Up
            </Button>
          </Field>
          <div className="relative text-center text-sm">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t "></div>
            </div>
            <span className="relative bg-card px-2 text-muted-foreground">
              or with continue with
            </span>
          </div>
          <div className="grid grid-cols-2 gap-1">
            <Button
              variant={"outline"}
              type="button"
              className="w-full cursor-pointer"
              onClick={()=>signInSocial("google")}

            >
              Google
            </Button>
            <Button
              variant={"outline"}
              type="button"
              className="w-full cursor-pointer"
              onClick={()=>signInSocial("github")}
            >
              Github
            </Button>
          </div>
          <div className="flex justify-center">
            Already have an account?{" "}
            <Link
              href={"sign-in"}
              className="underline underline-offset-4 hover:text-muted-foreground ml-1"
              onClick={()=>signInSocial("google")}
            >
              Sign In
            </Link>
          </div>
        </div>
        <div className="hidden md:flex justify-center md:flex-col items-center ">
          <img src={"./logo.svg"} width={130} height={130} />
          <div className="text-3xl font-bold mt-3">Meet Ai</div>
        </div>
      </Card>
      <div className="*:[a]:underline *:[a]:hover:text-primary text-muted-foreground text-xs text-center">
        By clicking continue, you agree to our <a href="#">Terms of Services</a>{" "}
        and<a href="#"> Privacy Policy</a>
      </div>
    </div>
  );
};
