// app/api/login/route.js
import connectDB from "@/lib/mongoose";
import User from "@/models/User";
import Role from "@/models/Role";
import bcrypt from "bcryptjs";

export async function POST(req) {
  try {
    await connectDB();
    const { email, password } = await req.json();

    // Find user
    const user = await User.findOne({ email }).populate("roleId");
    if (!user) {
      return new Response(
        JSON.stringify({ error: "Invalid email or password" }),
        { status: 400 }
      );
    }

    // Verify password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return new Response(
        JSON.stringify({ error: "Invalid email or password" }),
        { status: 400 }
      );
    }

    // Get role name
    const roleName = user.roleId?.roleName;

    return new Response(
      JSON.stringify({ message: "Login successful", roleName }),
      { status: 200 }
    );
  } catch (err) {
    console.error("Login Error:", err);
    return new Response(JSON.stringify({ error: "Server error" }), { status: 500 });
  }
}