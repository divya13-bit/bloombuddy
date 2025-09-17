"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { EyeIcon, EyeSlashIcon } from "@heroicons/react/24/outline";
import axios from "axios";

// Zod schema
const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email"),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters")
    .regex(/[A-Z]/, "Must contain an uppercase letter")
    .regex(/[0-9]/, "Must contain a number"),
  phone: z.string().min(10, "Phone must be at least 10 digits"),
  address: z.string().min(5, "Address too short"),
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

  const [msg, setMsg] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data) => {
    setMsg("");
    try {
      const res = await axios.post("/api/auth/register", { ...data, roleName: "Customer" });

      setMsg("✅ Registered successfully! Redirecting to login...");
      setTimeout(() => router.push("/login"), 1500);
    } catch (err) {
      console.error(err);
      if (err.response && err.response.data && err.response.data.error) {
        setMsg("❌ " + err.response.data.error);
      } else {
        setMsg("❌ Something went wrong");
      }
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
          🌱 BloomBuddy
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
         <select name="roleName" value={formData.roleName} onChange={handleChange} className="w-full p-3 border rounded-lg">
          <option value="Customer">Register as Customer</option>
          <option value="NurseryOwner">Register as Nursery Owner</option>
         </select>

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
