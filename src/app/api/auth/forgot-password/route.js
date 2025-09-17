// app/api/forgot-password/route.js
import connectDB from "@/lib/mongoose";
import User from "@/models/User";

export async function POST(req) {
  try {
    await connectDB();
    const { email } = await req.json();

    const user = await User.findOne({ email });
    if (!user) {
      return new Response(JSON.stringify({ error: "Email not found" }), { status: 404 });
    }

    return new Response(JSON.stringify({ message: "Email verified" }), { status: 200 });
  } catch (err) {
    return new Response(JSON.stringify({ error: "Server error" }), { status: 500 });
  }
}