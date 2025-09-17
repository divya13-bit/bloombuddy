"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { z } from "zod";
import axios from "axios";
import AuthLayout from "@/components/AuthLayout";

const registerSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters"),
  email: z.string().email("Invalid email"),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters")
    .regex(/[A-Z]/, "Must contain an uppercase letter")
    .regex(/[0-9]/, "Must contain a number"),
  phone: z.string().min(10, "Phone must be at least 10 digits"),
  address: z.string().min(5, "Address too short"),
});

export default function RegisterPage() {
  const router = useRouter();
  const [msg, setMsg] = useState("");
  const [showPassword, setShowPassword] = useState(false);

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
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-green-200 via-blue-200 to-purple-300 p-6">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md rounded-2xl bg-white p-8 shadow-2xl"
      >
        <h1 className="text-black text-center text-3xl font-bold mb-6">
          🌱 Create Your Account
        </h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Name */}
          <div>
            <input
              {...register("name")}
              placeholder="Full Name"
              className="text-black w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
          </div>

          {/* Email */}
          <div>
            <input
              {...register("email")}
              placeholder="Email"
              type="email"
              className="text-black w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
          </div>

          {/* Password */}
          <div className="relative">
            <input
              {...register("password")}
              placeholder="Password"
              type={showPassword ? "text" : "password"}
              className="text-black w-full p-3 border rounded-xl pr-10 focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
            >
              {showPassword ? <EyeSlashIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
            </button>
            {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>}
            <p className="text-xs text-gray-500 mt-1">
              Must be at least 6 characters, include 1 uppercase letter and 1 number.
            </p>
          </div>

          {/* Phone */}
          <div>
            <input
              {...register("phone")}
              placeholder="Phone Number"
              className="text-black w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
            {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>}
          </div>

          {/* Address */}
          <div>
            <input
              {...register("address")}
              placeholder="Address"
              className="text-black w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
            {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address.message}</p>}
          </div>

          {/* Submit */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-purple-500 to-indigo-500 text-white rounded-xl font-semibold shadow-lg"
          >
            Register
          </motion.button>
        </form>

        {msg && <p className="text-black mt-4 text-center">{msg}</p>}

        <p className="mt-4 text-center text-sm text-gray-600">
          Already have an account?{" "}
          <span className="text-blue-600 cursor-pointer" onClick={() => router.push("/login")}>
            Login
          </span>
        </p>
      </motion.div>
    </div>
  );
}
