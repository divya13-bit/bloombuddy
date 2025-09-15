import Product from "@/models/Product";
import connectDB from "@/lib/mongoose.ts";

export async function GET(req) {
  try {
    await connectDB(); // Make sure DB connection is established
    const products = await Product.find({});
    return new Response(JSON.stringify(products), { status: 200 });
  } catch (error) {
    return new Response(JSON.stringify({ error: "Failed to fetch products" }), { status: 500 });
  }
}