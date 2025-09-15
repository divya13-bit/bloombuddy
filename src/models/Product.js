import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  price: { type: Number, required: true },
  image: String, // URL to product image
  category: String,
  stock: { type: Number, default: 0 },
});

const Product = mongoose.models.Product || mongoose.model("Product", ProductSchema);

export default Product;