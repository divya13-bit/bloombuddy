const connectDB = require("../../../lib/mongoose");
const User = require("../../../models/User");
const Role = require("../../../models/Role");
const bcrypt = require("bcryptjs");
const { z } = require("zod");

// Zod schema for validation
const registerSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Password must be 6+ characters"),
  phone: z.string().optional(),
  address: z.string().optional(),
});

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    await connectDB();

    const parsed = registerSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: parsed.error.errors[0].message });
    }

    const { name, email, password, phone, address } = parsed.data;

    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: "User already exists. Please login." });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Get Customer role
    const customerRole = await Role.findOne({ roleName: "Customer" });
    if (!customerRole) {
      return res.status(500).json({ error: "Customer role not found" });
    }

    // Create user
    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
      roleId: customerRole._id,
      phone,
      address,
    });

    return res.status(201).json({ message: "User registered successfully", user: newUser });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Server error" });
  }
};