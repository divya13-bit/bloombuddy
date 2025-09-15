"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { EyeIcon, EyeSlashIcon } from "@heroicons/react/24/outline";
import axios from "axios";

// Zod schema for login
const loginSchema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export default function LoginPage() {
  const router = useRouter();
  const [msg, setMsg] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [showForgot, setShowForgot] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotMsg, setForgotMsg] = useState("");

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(loginSchema),
  });

  // Login submit
  const onSubmit = async (data) => {
    setMsg("");
    try {
      const res = await axios.post("/api/auth/login", data);
      const user = res.data.user;

      setMsg("✅ Login successful! Redirecting...");

      // Role-based redirect
      setTimeout(() => {
        if (user.roleName === "Customer") {
          router.push("/customer/dashboard");
        } else if (user.roleName === "NurseryOwner") {
          router.push("/nursery/dashboard");
        } else {
          router.push("/"); // fallback
        }
      }, 1500);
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
        <h1 className="text-black text-center text-3xl font-bold mb-6">🌱 Welcome Back</h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Email */}
          <div>
            <input
              {...register("email")}
              type="email"
              placeholder="Email"
              className="text-black w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
          </div>

          {/* Password */}
          <div className="relative">
            <input
              {...register("password")}
              type={showPassword ? "text" : "password"}
              placeholder="Password"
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
          </div>

          {/* Forgot Password */}
          <p
            className="text-sm text-blue-600 cursor-pointer mt-1 hover:underline"
            onClick={() => router.push("/forgot-password")}
          >
            Forgot Password?
          </p>

          {/* Submit */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-purple-500 to-indigo-500 text-white rounded-xl font-semibold shadow-lg"
          >
            Login
          </motion.button>
        </form>

        {msg && <p className="text-black mt-4 text-center">{msg}</p>}

        <p className="mt-4 text-center text-sm text-gray-600">
          Don't have an account?{" "}
          <span className="text-blue-600 cursor-pointer" onClick={() => router.push("/register")}>
            Register
          </span>
        </p>
      </motion.div>

      {/* Forgot Password Modal */}
      {showForgot && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 p-4 z-50">
          <div className="bg-white p-6 rounded-xl w-full max-w-sm shadow-lg">
            <h2 className="text-black text-xl font-bold mb-4">Reset Password</h2>
            <input
              type="email"
              placeholder="Enter your email"
              value={forgotEmail}
              onChange={(e) => setForgotEmail(e.target.value)}
              className="text-black w-full p-3 border rounded-xl mb-2"
            />
            <button
              onClick={async () => {
                setForgotMsg("");
                try {
                  const res = await axios.post("/api/auth/forgot-password", { email: forgotEmail });
                  setForgotMsg(res.data.message);
                } catch (err) {
                  setForgotMsg(err.response?.data?.error || "Something went wrong");
                }
              }}
              className="w-full py-2 bg-purple-500 text-white rounded-xl mt-2"
            >
              Send Reset Link
            </button>
            {forgotMsg && <p className="mt-2 text-sm text-center">{forgotMsg}</p>}
            <button
              onClick={() => setShowForgot(false)}
              className="mt-2 w-full py-2 text-sm text-black underline"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}