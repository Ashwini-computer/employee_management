
import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    // Login email — unique for every account
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },

    // Store only the bcrypt-hashed password
    password: {
      type: String,
      required: [true, "Password is required"],
      select: false,
    },

    // User role
    role: {
      type: String,
      enum: ["admin", "employee"],
      required: true,
      default: "employee",
    },

    // Link login account to the Employee document
    employeeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Employee",
      default: null,
      validate: {
        validator: function (value) {
          // Admin accounts do not require an employee profile.
          // Employee accounts must have an employee profile.
          if (this.role === "employee") {
            return value !== null && value !== undefined;
          }

          return true;
        },
        message: "Employee accounts must be linked to an employee profile.",
      },
    },

    // Disabled accounts cannot log in
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

// Create the model
const User = mongoose.model("User", userSchema);

export default User;
