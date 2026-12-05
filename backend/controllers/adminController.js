
import bcrypt from "bcryptjs";
import mongoose from "mongoose";

import Employee from "../models/Employee.js";
import User from "../models/User.js";

export const createEmployeeAccount = async (req, res) => {
  let createdEmployee = null;

  try {
    const {
      name,
      email,
      password,
      phone,
      company,
      department,
      position,
      salary,
      joiningDate,
      status,
      address,
    } = req.body;

    // Required field validation
    if (
      !name?.trim() ||
      !email?.trim() ||
      !password ||
      !department?.trim() ||
      !position?.trim()
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Name, email, password, department and position are required.",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 8 characters.",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const allowedDepartments = [
      "IT",
      "HR",
      "Finance",
      "Marketing",
      "Sales",
    ];

    const selectedDepartment = allowedDepartments.find(
      (item) => item.toLowerCase() === department.trim().toLowerCase()
    );

    if (!selectedDepartment) {
      return res.status(400).json({
        success: false,
        message: "Invalid department.",
      });
    }

    const employeeStatus = status || "Active";

    if (!["Active", "Inactive"].includes(employeeStatus)) {
      return res.status(400).json({
        success: false,
        message: "Invalid employee status.",
      });
    }

    const parsedSalary =
      salary === undefined || salary === "" ? 0 : Number(salary);

    if (!Number.isFinite(parsedSalary) || parsedSalary < 0) {
      return res.status(400).json({
        success: false,
        message: "Salary must be a valid non-negative number.",
      });
    }

    let parsedJoiningDate;

    if (joiningDate) {
      parsedJoiningDate = new Date(joiningDate);

      if (Number.isNaN(parsedJoiningDate.getTime())) {
        return res.status(400).json({
          success: false,
          message: "Invalid joining date.",
        });
      }
    }

    // Do not create duplicate login accounts.
    const existingUser = await User.findOne({
      email: normalizedEmail,
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "An account with this email already exists.",
      });
    }

    // Hash password before storing it.
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create the employee profile.
    createdEmployee = await Employee.create({
      name: name.trim(),
      email: normalizedEmail,
      phone: phone?.trim() || "",
      company: company?.trim() || "",
      department: selectedDepartment,
      position: position.trim(),
      salary: parsedSalary,
      ...(parsedJoiningDate
        ? { joiningDate: parsedJoiningDate }
        : {}),
      status: employeeStatus,
      address: address?.trim() || "",
    });

    try {
      // Link login account to the employee profile.
      await User.create({
        email: normalizedEmail,
        password: hashedPassword,
        role: "employee",
        employeeId: createdEmployee._id,
        isActive: employeeStatus === "Active",
      });
    } catch (userError) {
      // Roll back employee profile if account creation fails.
      await Employee.findByIdAndDelete(createdEmployee._id);
      createdEmployee = null;

      throw userError;
    }

    return res.status(201).json({
      success: true,
      message: "Employee and login account created successfully.",
      employee: {
        id: createdEmployee._id,
        name: createdEmployee.name,
        email: createdEmployee.email,
        department: createdEmployee.department,
        position: createdEmployee.position,
        status: createdEmployee.status,
      },
    });
  } catch (error) {
    // Handle MongoDB unique-index race conditions.
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "An account with this email already exists.",
      });
    }

    console.error("Create employee account error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Could not create employee account.",
    });
  }
};
