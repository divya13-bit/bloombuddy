import mongoose, { Schema, Document } from "mongoose";

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  roleId?: mongoose.Types.ObjectId; // optional
}

const UserSchema: Schema<IUser> = new Schema(
  {
    name: { type: String, required: true, minlength: 3 },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true, minlength: 6 },
    roleId: { type: Schema.Types.ObjectId, ref: "Role", required: false }, // 👈 optional
  },
  { timestamps: true }
);

export default mongoose.models.User ||
  mongoose.model<IUser>("User", UserSchema);
