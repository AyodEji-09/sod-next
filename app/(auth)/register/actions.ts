"use server";

import { API } from "@/lib/axios";
import { SignUpType } from "@/lib/schemas/auth-schema";
import { AxiosError } from "axios";
import { createSession } from "@/lib/session";
import { redirect } from "next/navigation";

export const register = async (payload: SignUpType) => {
  try {
    const { data } = await API.post("/auth/register", payload);

    const token = data.token || data.data?.token;
    if (token) {
      await createSession(token);
    } else {
      return { error: "No token received from server" };
    }
  } catch (error) {
    const err = error as AxiosError<{ message: string }>;
    const message =
      err.response?.data?.message || err.message || "Registration failed";
    return { error: message };
  }

  redirect("/dashboard");
};
