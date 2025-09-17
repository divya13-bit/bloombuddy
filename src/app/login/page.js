"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { z } from "zod";
import axios from "axios";
import AuthLayout from "@/components/AuthLayout";

const loginSchema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export default function LoginPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = loginSchema.safeParse(formData);
    if (!result.success) {
      const formErrors = {};
      result.error.errors.forEach((err) => {
        formErrors[err.path[0]] = err.message;
      });
      setErrors(formErrors);
      return;
    }

    try {
      const res = await axios.post("/api/login", formData);
      alert(res.data.message || "Login successful ✅");

      if (res.data.roleName === "Customer") router.push("/dashboard/customer");
      else if (res.data.roleName === "NurseryOwner") router.push("/dashboard/nursery");
    } catch (err) {
      alert(err.response?.data?.error || "Invalid credentials ❌");
    }
  };

  return (
    <AuthLayout title="Login">
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="email" name="email" placeholder="Email Address" value={formData.email} onChange={handleChange} className="w-full p-3 border rounded-lg" />
        {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}

        <input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} className="w-full p-3 border rounded-lg" />
        {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}

        <div className="flex justify-between items-center">
          <button type="submit" className="bg-green-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-green-700 transition">
            Login
          </button>
          <button type="button" onClick={() => router.push("/forgot-password")} className="text-green-600 hover:underline">
            Forgot Password?
          </button>
        </div>
      </form>
    </AuthLayout>
  );
}