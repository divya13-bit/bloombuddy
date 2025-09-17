"use client";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { z } from "zod";
import axios from "axios";
import AuthLayout from "@/components/AuthLayout";

const resetSchema = z
  .object({
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string().min(6, "Confirm Password is required"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export default function ResetPasswordPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email");
  const [formData, setFormData] = useState({ password: "", confirmPassword: "" });
  const [errors, setErrors] = useState({});

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = resetSchema.safeParse(formData);
    if (!result.success) {
      const formErrors = {};
      result.error.errors.forEach((err) => {
        formErrors[err.path[0]] = err.message;
      });
      setErrors(formErrors);
      return;
    }

    try {
      const res = await axios.post("/api/reset-password", {
        email,
        password: formData.password,
      });
      alert(res.data.message || "Password reset successful ✅");
      router.push("/login");
    } catch (err) {
      alert(err.response?.data?.error || "Something went wrong ❌");
    }
  };

  return (
    <AuthLayout title="Reset Password" subtitle={`for ${email}`}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="password" name="password" placeholder="New Password" value={formData.password} onChange={handleChange} className="w-full p-3 border rounded-lg" />
        {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}

        <input type="password" name="confirmPassword" placeholder="Confirm Password" value={formData.confirmPassword} onChange={handleChange} className="w-full p-3 border rounded-lg" />
        {errors.confirmPassword && <p className="text-red-500 text-sm">{errors.confirmPassword}</p>}

        <button type="submit" className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition">
          Reset Password
        </button>
      </form>
    </AuthLayout>
  );
}