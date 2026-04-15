import axios from "axios";

export const API = axios.create({
  baseURL: process.env.BASE_URL || "http://localhost:5000/api/v1",
});
