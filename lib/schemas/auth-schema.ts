import { z } from "zod";

export const authSchema = (type: "sign-in" | "sign-up") =>
  z.object({
    firstName:
      type === "sign-in"
        ? z.string().optional()
        : z.string().min(2, {
            message: "First name must be at least 2 characters long",
          }),
    lastName:
      type === "sign-in"
        ? z.string().optional()
        : z.string().min(2, {
            message: "Last name must be at least 2 characters long",
          }),
    phone:
      type === "sign-in"
        ? z.string().optional()
        : z.string().min(8, {
            message: "Phone number is required",
          }),
    email: z.email(),
    password: z.string().min(6, {
      message: "Password must be at least 6 characters long",
    }),
    center:
      type === "sign-in"
        ? z.string().optional()
        : z.string().min(1, { message: "Please select a center" }),
  });
