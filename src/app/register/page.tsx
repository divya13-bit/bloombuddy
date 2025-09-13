"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";

const RegisterSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters"),
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type RegisterInput = z.infer<typeof RegisterSchema>;

export default function RegisterPage() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterInput>({
    resolver: zodResolver(RegisterSchema),
  });

  const [msg, setMsg] = useState("");

  const onSubmit = async (data: RegisterInput) => {
    setMsg("");
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const result = await res.json();
    console.log("Result",result);
    if (res.ok) {
      setMsg("✅ Registered successfully!");
    } else {
      setMsg(`❌ ${result.error}`);
    }
  };

  return (
    <div className="relative flex items-center justify-center min-h-screen bg-green-100 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md sm:max-w-lg md:max-w-xl lg:max-w-md mx-auto p-6 sm:p-8 md:p-10 bg-white shadow rounded-xl">
        <h1 className="text-black text-2xl sm:text-3xl md:text-4xl font-bold mb-6 text-center">
          Register
        </h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div>
            <input
              type="text"
              placeholder="Name"
              {...register("name")}
              className="text-black border p-3 w-full rounded focus:ring-2 focus:ring-green-500 focus:outline-none"
            />
            {errors.name && (
              <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
            )}
          </div>

          <div>
            <input
              type="email"
              placeholder="Email"
              {...register("email")}
              className="text-black border p-3 w-full rounded focus:ring-2 focus:ring-green-500 focus:outline-none"
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
            )}
          </div>

          <div>
            <input
              type="password"
              placeholder="Password"
              {...register("password")}
              className="text-black border p-3 w-full rounded focus:ring-2 focus:ring-green-500 focus:outline-none"
            />
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-green-600 text-white p-3 rounded font-medium hover:bg-green-700 transition duration-200 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isSubmitting ? "Registering..." : "Register"}
          </button>
        </form>

        {msg && (
          <p className="text-black mt-6 text-center text-base sm:text-lg">
            {msg}
          </p>
        )}
      </div>
    </div>
  );
}
