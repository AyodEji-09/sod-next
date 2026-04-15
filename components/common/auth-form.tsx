"use client";

import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Resolver, useForm } from "react-hook-form";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";

import { signInSchema, signUpSchema } from "@/lib/schemas/auth-schema";

import CustomInput from "@/components/common/custom-input";
import { login } from "@/app/(auth)/login/actions";
import { register } from "@/app/(auth)/register/actions";

export default function AuthForm({ type }: { type: "sign-in" | "sign-up" }) {
  const router = useRouter();
  const form = useForm<z.infer<typeof signUpSchema>>({
    resolver: zodResolver(
      type === "sign-in" ? signInSchema : signUpSchema,
    ) as unknown as Resolver<z.infer<typeof signUpSchema>>,
    defaultValues: {
      firstName: "",
      lastName: "",
      phone: "",
      email: "",
      password: "",
      center: "",
    },
  });

  const { isSubmitting } = form.formState;

  const onSubmit = async (values: z.infer<typeof signUpSchema>) => {
    if (type === "sign-in") {
      try {
        const res = await login(values);
        if (res?.error) {
          toast.error(res.error);
        } else if (res?.success) {
          router.push("/dashboard");
        }
      } catch (error) {
        console.error("Error signing in:", error);
        toast.error("An unexpected error occurred.");
      }
    }

    if (type === "sign-up") {
      try {
        const res = await register(values);
        if (res?.error) {
          toast.error(res.error);
        } else if (res?.success) {
          router.push("/dashboard");
        }
      } catch (error) {
        console.error("Error signing up:", error);
        toast.error("An unexpected error occurred.");
      }
    }
  };

  return (
    <div className="w-full">
      <h1 className="text-3xl font-bold text-gray-900">
        {type === "sign-in" ? "Login" : "Register"}
      </h1>
      <div className="mt-8.5">
        <form onSubmit={form.handleSubmit(onSubmit)} className="mb-5 space-y-5">
          <div className="space-y-4">
            {type === "sign-up" && (
              <>
                <CustomInput
                  form={form}
                  name="firstName"
                  label="First Name"
                  type="text"
                  placeholder="Enter your first name"
                />

                <CustomInput
                  form={form}
                  name="lastName"
                  label="Last Name"
                  type="text"
                  placeholder="Enter your last name"
                />

                <CustomInput
                  form={form}
                  name="phone"
                  label="Phone Number"
                  type="number"
                  placeholder="Enter your phone number"
                />
              </>
            )}

            <CustomInput
              form={form}
              name="email"
              label="Email"
              type="email"
              placeholder="Enter your email"
            />

            {type === "sign-up" && (
              <CustomInput
                form={form}
                name="center"
                label="Center"
                type="select"
                placeholder="Select a center"
                options={[
                  { label: "Placeholder 1", value: "placeholder-1" },
                  { label: "Placeholder 2", value: "placeholder-2" },
                ]}
              />
            )}

            <CustomInput
              form={form}
              name="password"
              label="Password"
              type="password"
              placeholder="••••••"
            />
          </div>

          {type === "sign-in" && (
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-1.5 text-[#11142D]">
                <Checkbox className="cursor-pointer" />
                <p>Remember for 30 days</p>
              </div>
              <Link href="/forgot-password" className="text-[#475BE8]">
                Forgot Password?
              </Link>
            </div>
          )}
          <Button
            type="submit"
            className="h-auto w-full cursor-pointer bg-[#475BE8]! py-3 text-[#FCFCFC]"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <Loader2 size={20} className="animate-spin" /> Loading...
              </>
            ) : type === "sign-in" ? (
              "Login"
            ) : (
              "Register"
            )}
          </Button>
        </form>
        <p className="mt-4 text-center text-sm">
          {type === "sign-in"
            ? "Don't have an account? "
            : "Already have an account? "}
          <Link
            href={type === "sign-in" ? "/register" : "/login"}
            className="text-[#475BE8]"
          >
            {type === "sign-in" ? "Register" : "Login"}
          </Link>
        </p>
      </div>
    </div>
  );
}
