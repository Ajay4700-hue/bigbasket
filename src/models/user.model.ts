import mongoose from "mongoose";
interface IUser {
  _id: mongoose.Types.ObjectId;
  name: string;
  email: string;
  password?: string;
  role: "user" | "deliveryBoy" | "admin";
}
const userSchema = new mongoose.Schema<IUser>(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    password: {
      type: String,
        required:false
        },
    role: {
      type: String,
      required: true,
      enum: ["user", "deliveryBoy", "admin"],
      default: "user",
    },
  },
  { timestamps: true },
);
const User = mongoose.models?.User || mongoose.model("User", userSchema)

export default User