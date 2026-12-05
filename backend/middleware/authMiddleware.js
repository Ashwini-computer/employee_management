
import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader?.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Please login first",
      });
    }

    if (!process.env.JWT_SECRET) {
      console.error("JWT_SECRET is missing from .env");

      return res.status(500).json({
        success: false,
        message: "Server authentication is not configured",
      });
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Admin account authenticated using .env credentials
    if (decoded.id === "env-admin" && decoded.role === "admin") {
      const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();

      if (!adminEmail) {
        return res.status(401).json({
          success: false,
          message: "Admin account is not configured",
        });
      }

      req.user = {
        id: "env-admin",
        email: adminEmail,
        role: "admin",
        employeeId: null,
      };

      return next();
    }

    // Employee accounts authenticated through MongoDB
    if (!decoded.id || decoded.role !== "employee") {
      return res.status(401).json({
        success: false,
        message: "Invalid authentication token",
      });
    }

    const user = await User.findById(decoded.id)
      .select("_id email role employeeId isActive");

    if (!user || !user.isActive) {
      return res.status(401).json({
        success: false,
        message: "Account is inactive or unavailable",
      });
    }

    if (user.role !== "employee") {
      return res.status(403).json({
        success: false,
        message: "Invalid account role",
      });
    }

    req.user = {
      id: user._id.toString(),
      email: user.email,
      role: user.role,
      employeeId: user.employeeId,
    };

    return next();
  } catch (error) {
    console.error("Authentication error:", error.message);

    return res.status(401).json({
      success: false,
      message: "Invalid or expired token. Please login again.",
    });
  }
};

export const adminOnly = (req, res, next) => {
  if (req.user?.role !== "admin") {
    return res.status(403).json({
      success: false,
      message: "Admin access only",
    });
  }

  return next();
};
