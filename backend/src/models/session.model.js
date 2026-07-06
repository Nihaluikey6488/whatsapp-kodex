import { Schema, model } from "mongoose";
import bcrypt from "bcrypt";
const sessionSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      index: true,
      unique: true,
      required: true,
    },
    refreshToken: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

// hash refreshToken before save
sessionSchema.pre("save", async function () {
  if (this.isModified("refreshToken")) {
    this.refreshToken = await bcrypt.hash(this.refreshToken, 10);
  }
});
// compare refreshToken

sessionSchema.methods.compareRefreshToken = async function (refreshToken) {
  return await bcrypt.compare(refreshToken, this.refreshToken);
};

const sessionModel = model("Session", sessionSchema);
export default sessionModel;
