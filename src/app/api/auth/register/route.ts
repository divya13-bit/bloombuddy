import { NextResponse } from "next/server";
import clientPromise from "@/lib/db";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, password } = body;

    const client = await clientPromise;
    const db = client.db("bloombuddy"); // your database name
    const users = db.collection("users"); // your collection name

    // Check if user exists
    const existingUser = await users.findOne({ email });
    if (existingUser) {
      return NextResponse.json({ error: "User already exists" }, { status: 400 });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert user
    await users.insertOne({
      name,
      email,
      password: hashedPassword,
      createdAt: new Date(),
    });

    return NextResponse.json({ message: "✅ User registered successfully!" }, { status: 201 });
  } catch (err) {
    console.error("❌ Registration error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
