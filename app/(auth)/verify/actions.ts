"use server";

import { API } from "@/lib/axios";
import { AxiosError } from "axios";
import { createSession } from "@/lib/session";

export const verifyOtpAction = async (payload: { token: string; email: string }) => {
  try {
    const { data } = await API.post("/auth/verify-Email", payload);
    const token = data.token || data.data?.token;
    
    if (token) {
      await createSession(token);
    }
    
    return { success: true, tokenReceived: !!token };
  } catch (error) {
    const err = error as AxiosError<{ message: string }>;
    const message = err.response?.data?.message || err.message || "Verification failed";
    return { error: message };
  }
};

export const requestOtpAction = async (email: string) => {
  try {
    await API.post("/auth/request-token", { email, type: "verifyEmail" });
    return { success: true };
  } catch (error) {
    const err = error as AxiosError<{ message: string }>;
    const message = err.response?.data?.message || err.message || "Failed to resend code";
    return { error: message };
  }
};
