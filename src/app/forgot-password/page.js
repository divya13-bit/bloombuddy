"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { z } from "zod";
import axios from "axios";
import AuthLayout from "@/components/AuthLayout";

const forgotSchema = z.object({
  email: z.string().email("Invalid email"),
});

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const result = forgotSchema.safeParse({ email });
    if (!result.success) {
      setError(result.error.errors[0].message);
      return;
    }

    try {
      const res = await axios.post("/api/forgot-password", { email });
      alert(res.data.message || "Email found ✅ Redirecting...");
      router.push("/reset-password?email=" + encodeURIComponent(email));
    } catch (err) {
      alert(err.response?.data?.error || "Something went wrong ❌");
    }
  };

  return (
    <AuthLayout title="Forgot Password" subtitle="Enter your registered email.">
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="email" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full p-3 border rounded-lg" />
        {error && <p className="text-red-500 text-sm">{error}</p>}

        <button type="submit" className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition">
          Submit
        </button>
      </form>
    </AuthLayout>
  );
}