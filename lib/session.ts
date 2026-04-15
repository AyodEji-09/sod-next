import "server-only";

import { cookies } from "next/headers";
import { User } from "@/types";

export async function createSession(token: string) {
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days

  const cookieStore = await cookies();
  cookieStore.set("session_token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    expires: expiresAt,
    sameSite: "lax",
    path: "/",
  });
}

export async function verifySession() {
  const cookieStore = await cookies();
  const token = cookieStore.get("session_token")?.value;

  if (!token) {
    return null;
  }

  return token;
}

export async function getUser(): Promise<User | null> {
  const token = await verifySession();
  if (!token) return null;

  try {
    const baseURL = process.env.BASE_URL || "http://localhost:5000/api/v1";
    const res = await fetch(`${baseURL}/user`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      next: { revalidate: 60 }, // Optional caching
    });

    if (!res.ok) return null;

    const json = await res.json();
    return json.data || json.user || json;
  } catch (error) {
    console.error("Failed to fetch user in session", error);
    return null;
  }
}

export async function deleteSession() {
  const cookieStore = await cookies();
  cookieStore.delete("session_token");
}
