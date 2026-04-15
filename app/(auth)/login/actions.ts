"use server";

import { API } from "@/lib/axios";
import { SignInType } from "@/lib/schemas/auth-schema";
import { AxiosError } from "axios";
import { createSession, deleteSession } from "@/lib/session";
import { redirect } from "next/navigation";

export const login = async (
  payload: SignInType,
): Promise<{ success?: boolean; error?: string; status?: number }> => {
  try {
    const { data } = await API.post("/auth/login", payload);

    const token = data.token || data.data?.token;
    if (token) {
      await createSession(token);
      return { success: true };
    } else {
      return { error: "No token received from server" };
    }
  } catch (error) {
    const err = error as AxiosError<{ message: string }>;
    const message =
      err.response?.data?.message || err.message || "Login failed";
    const status = err.response?.status;
    return { error: message, status };
  }
};

export const logout = async () => {
  await deleteSession();
  redirect("/login");
};
