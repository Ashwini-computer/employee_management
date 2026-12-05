import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Employee name is required"],
      trim: true
    },

    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      trim: true,
      lowercase: true
    },

    phone: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true
    },

    company: {
      type: String,
      required: [true, "Company is required"],
      trim: true
    },

    department: {
      type: String,
      required: [true, "Department is required"],
      trim: true
    },

    position: {
      type: String,
      required: [true, "Position is required"],
      trim: true
    },

    salary: {
      type: Number,
      required: [true, "Salary is required"],
      min: 0
    },

    joiningDate: {
      type: Date,
      required: [true, "Joining date is required"]
    },

    status: {
      type: String,
      enum: ["Active", "Inactive"],
      default: "Active"
    },

    address: {
      type: String,
      default: "",
      trim: true
    }
  },
  {
    timestamps: true
  }
);

const Employee = mongoose.model("Employee", employeeSchema);

export default Employee;