"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { z } from "zod";
import axios from "axios";
import AuthLayout from "@/components/AuthLayout";

const registerSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters"),
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  phone: z.string().optional(),
  address: z.string().optional(),
  roleName: z.enum(["Customer", "NurseryOwner"]),
});

export default function RegisterPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    address: "",
    roleName: "Customer",
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = registerSchema.safeParse(formData);
if (!result.success) {
  const formErrors = {};
  result.error.issues.forEach((err) => {
    formErrors[err.path[0]] = err.message;
  });
  setErrors(formErrors);
  return;
}

    try {
      const res = await axios.post("/api/register", formData);
      alert(res.data.message || "Registered successfully ✅");
      router.push("/login");
    } catch (err) {
      alert(err.response?.data?.error || "Something went wrong ❌");
    }
  };

  return (
    <AuthLayout title="Create Account">
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="text" name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} className="w-full p-3 border rounded-lg" />
        {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}

        <input type="email" name="email" placeholder="Email Address" value={formData.email} onChange={handleChange} className="w-full p-3 border rounded-lg" />
        {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}

        <input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} className="w-full p-3 border rounded-lg" />
        {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}

        <input type="text" name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} className="w-full p-3 border rounded-lg" />

        <textarea name="address" placeholder="Address" value={formData.address} onChange={handleChange} className="w-full p-3 border rounded-lg" />

        <select name="roleName" value={formData.roleName} onChange={handleChange} className="w-full p-3 border rounded-lg">
          <option value="Customer">Register as Customer</option>
          <option value="NurseryOwner">Register as Nursery Owner</option>
        </select>

        <button type="submit" className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition">
          Register
        </button>
      </form>
    </AuthLayout>
  );
}