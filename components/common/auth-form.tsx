"use client";

import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Resolver, useForm } from "react-hook-form";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";

import { signInSchema, signUpSchema } from "@/lib/schemas/auth-schema";
import { API } from "@/lib/axios";
import { Center } from "@/types";

import CustomInput from "@/components/common/custom-input";
import { login } from "@/app/(auth)/login/actions";
import { register } from "@/app/(auth)/register/actions";
import { verifyOtpAction, requestOtpAction } from "@/app/(auth)/verify/actions";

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

  const [centers, setCenters] = useState<{ label: string; value: string }[]>(
    [],
  );
  const [loadingCenters, setLoadingCenters] = useState(type === "sign-up");

  // OTP Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [otp, setOtp] = useState("");
  const [verifyEmail, setVerifyEmail] = useState("");
  const [verifyLoading, setVerifyLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);

  useEffect(() => {
    if (type === "sign-up") {
      API.get("/center")
        .then((res) => {
          let centerList: Center[] = [];
          if (Array.isArray(res.data?.data?.docs)) {
            centerList = res.data.data.docs;
          } else if (Array.isArray(res.data?.data)) {
            centerList = res.data.data;
          } else if (Array.isArray(res.data)) {
            centerList = res.data;
          }

          setCenters(
            centerList.map((c) => ({
              label: c.name || "Unknown Center",
              value: c._id,
            })),
          );
        })
        .catch((error) => {
          console.error("Error fetching centers:", error);
          toast.error("Failed to load centers");
        })
        .finally(() => setLoadingCenters(false));
    }
  }, [type]);

  const handleResendOtp = async () => {
    if (!verifyEmail) return;
    setResendLoading(true);
    const res = await requestOtpAction(verifyEmail);
    if (res?.error) {
      toast.error(res.error);
    } else {
      toast.success("Verification code resent");
    }
    setResendLoading(false);
  };

  const handleVerifyOtp = async () => {
    if (otp.length < 6) {
      return toast.error("Please enter the complete 6-digit code");
    }
    setVerifyLoading(true);

    const res = await verifyOtpAction({ token: otp, email: verifyEmail });

    if (res?.error) {
      toast.error(res.error);
      setVerifyLoading(false);
    } else {
      toast.success("Email verified! Logging you in...");
      setIsModalOpen(false);

      // If verify didn't already log us in via cookie (e.g. backend changes not applied yet)
      // we explicitly call the login action to get the session token.
      const credentials = form.getValues();
      const loginRes = await login({
        email: credentials.email,
        password: credentials.password,
      });
      if (loginRes?.error) {
        toast.error("Please log in manually.");
        if (type === "sign-up") router.push("/login");
      } else {
        router.push("/dashboard");
      }
      setVerifyLoading(false);
    }
  };

  const onSubmit = async (values: z.infer<typeof signUpSchema>) => {
    if (type === "sign-in") {
      const res = await login(values);
      if (
        res?.status === 402 ||
        res?.error?.toLowerCase().includes("not verified")
      ) {
        // User needs to verify email
        setVerifyEmail(values.email);
        const otpReq = await requestOtpAction(values.email);
        if (otpReq.error) {
          toast.error(otpReq.error);
        } else {
          toast.info("A verification code has been sent to your email");
          setIsModalOpen(true);
        }
      } else if (res?.error) {
        toast.error(res.error);
      } else if (res?.success) {
        router.push("/dashboard");
      }
    }

    if (type === "sign-up") {
      const res = await register(values);
      if (res?.error) {
        toast.error(res.error);
      } else if (res?.success) {
        // Automatically show the OTP modal since backend sent the OTP
        setVerifyEmail(values.email);
        toast.success("Account created successfully!");
        setIsModalOpen(true);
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
                  type="string"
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
                placeholder={
                  loadingCenters ? "Loading centers..." : "Select a center"
                }
                disabled={loadingCenters}
                options={centers}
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

      {/* OTP Verification Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-md" showCloseButton={false}>
          <DialogHeader>
            <DialogTitle className="text-center text-xl">
              Verify Your Email
            </DialogTitle>
            <DialogDescription className="text-center text-[#6B7280]">
              Enter the 6-digit code sent to{" "}
              <span className="font-semibold text-[#001F54]">
                {verifyEmail}
              </span>
            </DialogDescription>
          </DialogHeader>

          <div className="flex flex-col items-center gap-6 py-4">
            <InputOTP
              maxLength={6}
              value={otp}
              onChange={(val) => setOtp(val)}
              disabled={verifyLoading}
            >
              <InputOTPGroup>
                <InputOTPSlot index={0} />
                <InputOTPSlot index={1} />
                <InputOTPSlot index={2} />
                <InputOTPSlot index={3} />
                <InputOTPSlot index={4} />
                <InputOTPSlot index={5} />
              </InputOTPGroup>
            </InputOTP>

            <p className="text-center text-xs text-[#6B7280]">
              Didn't get the code?{" "}
              <button
                type="button"
                onClick={handleResendOtp}
                disabled={resendLoading || verifyLoading}
                className="font-semibold text-[#475BE8] hover:underline disabled:opacity-50"
              >
                {resendLoading ? "Sending..." : "Resend"}
              </button>
            </p>

            <div className="flex w-full flex-col gap-2">
              <Button
                onClick={handleVerifyOtp}
                disabled={verifyLoading || otp.length < 6}
                className="bg-[#475BE8]! text-white"
              >
                {verifyLoading ? (
                  <>
                    <Loader2 size={16} className="mr-2 animate-spin" /> Verify
                    &amp; Log In
                  </>
                ) : (
                  "Verify & Log In"
                )}
              </Button>
              <Button
                variant="outline"
                onClick={() => setIsModalOpen(false)}
                disabled={verifyLoading}
                className="w-full"
              >
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
