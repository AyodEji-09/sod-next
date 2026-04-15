import axios from "axios";

export const API = axios.create({
  // Use absolute URL on the server, relative /api path on the client
  baseURL: typeof window === "undefined" ? process.env.BASE_URL : "/api",
});
