import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  phone: { type: String, required: true },
  address: { type: String, required: true },
  roleName: { type: String, required: true },
  resetToken: {type:String},
  resetTokenExpire: {type:Date}, // Customer or NurseryOwner
});


export default mongoose.models.User || mongoose.model("User", UserSchema);