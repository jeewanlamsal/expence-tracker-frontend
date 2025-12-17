"use client";
/**This line tells Next.js that this file runs in the browser (client-side), not on the server.
That’s because:
It uses React hooks (useState)
It uses toast for notifications
It uses useRouter() for navigation
👉 All of those require a browser environment.
Without "use client", Next.js would treat this file as a server component, and those cannot have interactivity */

import { useState } from "react";
import { api } from "@/lib/axios";
import { useUserStore } from "@/store/userStore";
//Comes from a Zustand store (used for global state — like keeping user data logged in).
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
//Next.js hook to programmatically navigate (like redirect to /dashboard after signup).

export default function RegisterPage() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const setUser = useUserStore((s) => s.setUser);
  /**Calls Zustand hook to pick the setUser function from the store.
setUser will be used to save user data returned by the backend (often includes token, id, name, etc.). */
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    //Defines a change handler for input fields. Typed with TypeScript: e is an input change event.
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  /**Updates form state by copying previous fields (...form) and replacing the field whose name attribute equals e.target.name with the new e.target.value.
Example: if user types in the email field, e.target.name === "email" so it updates form.email. This pattern supports multiple inputs with a single handler. */

  const handleSubmit = async (e: React.FormEvent) => {
    //Defines the submit handler for the form. Marked async because it will await the network request.
    e.preventDefault();
    try {
      const { data } = await api.post("/auth/register", form);
      setUser(data);
      //Stores returned user data in global state (Zustand). This typically includes user info and maybe a token. After this, other components reading useUserStore can access the user.
      toast.success("Registered successfully!");
      router.push("/dashboard");
      //navigate user to dashboard page
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Registration failed");
    }
  };
  /**err.response?.data?.message tries to read a friendly error from the server 
   * (for example { message: "User already exists" }). 
   * If missing, it falls back to "Registration failed". 
   * The ?. prevents runtime crashes when response is undefined (like in network errors). */

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-2xl shadow-md w-96"
      >
        <h1 className="text-2xl font-bold mb-4 text-center">Create Account</h1>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          className="border p-2 w-full mb-3 rounded-md"
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="border p-2 w-full mb-3 rounded-md"
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          className="border p-2 w-full mb-3 rounded-md"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white py-2 w-full rounded-md hover:bg-blue-700"
        >
          Register
        </button>
        <p className="text-center mt-3 text-sm">
          Already have an account?{" "}
          <a href="/login" className="text-blue-600 hover:underline">
            Login
          </a>
        </p>
      </form>
    </div>
  );
}
