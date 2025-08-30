import { model, Schema } from "mongoose";
import { IUser, Role } from "./user.interface";

const userSchema = new Schema<IUser>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    phone: { type: String, required: true },

    age: { type: Number },
    gender: { type: String, enum: ["male", "female", "other"] },
    profileImage: { type: String },

    role: {
      type: String,
      enum: Object.values(Role),
      default: Role.RIDER,
      required: true,
    },
    isBlocked: { type: Boolean, default: false },

    riderProfile: {
      totalRides: { type: Number, default: 0 },
      cancelCount: { type: Number, default: 0 },
    },

    driverProfile: {
      isApproved: { type: Boolean, default: false },
      isAvailable: { type: Boolean, default: false },
      currentRideId: {
        type: Schema.Types.ObjectId,
        ref: "Ride",
        default: null,
      },
      vehicle: {
        type: { type: String },
        model: { type: String },
        plateNumber: { type: String },
        color: { type: String },
      },
      licenseNumber: { type: String },
      earnings: { type: Number, default: 0 },
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

export const User = model<IUser>("User", userSchema);
