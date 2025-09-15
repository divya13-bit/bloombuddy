import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "../models/User.js";
import connectDB from "../lib/mongoose.js";

const seedNursery = async () => {
  await connectDB();

  const existingNursery = await User.findOne({ email: "greenleaf@example.com" });
  if (existingNursery) {
    console.log("Nursery already exists!");
    process.exit(0);
  }

  const hashedPassword = await bcrypt.hash("nursery123", 10);

  const nursery = new User({
    name: "GreenLeaf Nursery",
    email: "greenleaf@example.com",
    password: hashedPassword,
    phone: "9876543210",
    address: "123 Plant Street, Vadodara",
    role: "NurseryOwner",
  });

  await nursery.save();
  console.log("Nursery owner seeded successfully!");
  process.exit(0);
};

seedNursery();