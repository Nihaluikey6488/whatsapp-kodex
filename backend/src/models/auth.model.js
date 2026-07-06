import { Schema, model } from "mongoose";
import bcrypt from "bcrypt";
let userSchema = new Schema(
  {
    username: {
      type: String,
      trim: true,
      required: true,
      index: true,
      unique: true,
    },
    email: {
      type: String,
      trim: true,
      required: true,
      unique: true,
      lowercase: true,
      index: true,
    },
    password: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);
// hash password before save

userSchema.pre("save", async function () {
  if (this.isModified("password")) {
    this.password = await bcrypt.hash(this.password, 10);
  }
});

// compare password

userSchema.methods.comparePassword = async function (password) {
  return await bcrypt.compareSync(password, this.password);
};

const userModel = model("User", userSchema);
export default userModel;
