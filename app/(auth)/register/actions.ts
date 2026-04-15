"use server";

import { API } from "@/lib/axios";
import { SignUpType } from "@/lib/schemas/auth-schema";
import { AxiosError } from "axios";

export const register = async (
  payload: SignUpType,
): Promise<{ success?: boolean; error?: string }> => {
  try {
    const { center, ...rest } = payload;

    await API.post("/auth/register", {
      ...rest,
      centerId: center,
    });

    return { success: true };
  } catch (error) {
    const err = error as AxiosError<{ message: string }>;
    const message =
      err.response?.data?.message || err.message || "Registration failed";
    return { error: message };
  }
};
