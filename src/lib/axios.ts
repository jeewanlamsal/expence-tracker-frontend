import axios from "axios";

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api",
});

api.interceptors.request.use((config) => {
    //An interceptor means: Before every request is sent, run this piece of code.
  if (typeof window !== "undefined") {
    /**Checks if the code is running in the browser, not on the server.
Because localStorage only exists in browsers (not on the server).
Next.js sometimes runs code on the server, so this prevents errors. */
    const token = localStorage.getItem("token");
    /**Gets the user’s JWT token (authentication token) from localStorage.
This token was probably saved after login or registration. */
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  /**If a token exists, it adds it to the request header like this:
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6...
This tells the backend who is making the request.
The backend can then verify the token and know which user it belongs to. */
  return config;
});
