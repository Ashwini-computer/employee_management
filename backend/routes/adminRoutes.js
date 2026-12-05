
import express from "express";

import {
  protect,
  adminOnly,
} from "../middleware/authMiddleware.js";

import {
  createEmployeeAccount,
} from "../controllers/adminController.js";

const router = express.Router();

router.post(
  "/employees",
  protect,
  adminOnly,
  createEmployeeAccount
);

export default router;
