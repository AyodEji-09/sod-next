export type Role = "admin" | "coordinator" | "user";

export interface User {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  type: Role;
  createdAt: string;
  updatedAt: string;
}

export interface Center {
  _id: string;
  name: string;
  address?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Payment {
  _id: string;
  userId: string;
  amount: number;
  status: "pending" | "completed" | "failed";
  createdAt: string;
  updatedAt: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  token?: string;
  user?: User;
}
