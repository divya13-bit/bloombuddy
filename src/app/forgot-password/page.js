"use client";
import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");

    try {
      const res = await axios.post("/api/auth/forgot-password", { email });
      setMsg("✅ Reset link sent to your email");
      setTimeout(() => router.push("/login"), 3000);
    } catch (err) {
      setMsg("❌ " + (err.response?.data?.error || "Something went wrong"));
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-green-200 via-blue-200 to-purple-300 p-6">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-2xl">
        <h1 className="text-black text-center text-3xl font-bold mb-6">🔑 Forgot Password</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
            className="text-black w-full p-3 border rounded-xl"
          />
          <button
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-purple-500 to-indigo-500 text-white rounded-xl font-semibold"
          >
            Send Reset Link
          </button>
        </form>
        {msg && <p className="text-black mt-4 text-center">{msg}</p>}
      </div>
    </div>
  );
}