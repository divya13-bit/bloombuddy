// app/api/register/route.js
import connectDB from "@/lib/mongoose";
import User from "@/models/User";
import Role from "@/models/Role";
import bcrypt from "bcryptjs";

export async function POST(req) {
  try {
    await connectDB();
    const { name, email, password, phone, address, roleName } = await req.json();

    // Check if email exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return new Response(
        JSON.stringify({ error: "Email already exists" }),
        { status: 400 }
      );
    }

    // Find role by roleName
    const role = await Role.findOne({ roleName });
    if (!role) {
      return new Response(
        JSON.stringify({ error: "Invalid role" }),
        { status: 400 }
      );
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Save new user
    const newUser = new User({
      name,
      email,
      password: hashedPassword,
      phone,
      address,
      roleId: role._id,
    });

    await newUser.save();

    return new Response(
      JSON.stringify({ message: "User registered successfully" }),
      { status: 201 }
    );
  } catch (err) {
    console.error("Register Error:", err);
    return new Response(JSON.stringify({ error: "Server error" }), { status: 500 });
  }
}