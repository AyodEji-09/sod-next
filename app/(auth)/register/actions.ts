"use server";

import { API } from "@/lib/axios";
import { SignUpType } from "@/lib/schemas/auth-schema";
import { AxiosError } from "axios";
import { createSession } from "@/lib/session";

export const register = async (
  payload: SignUpType,
): Promise<{ success?: boolean; error?: string }> => {
  try {
    const { data } = await API.post("/auth/register", payload);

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
      err.response?.data?.message || err.message || "Registration failed";
    return { error: message };
  }
};
