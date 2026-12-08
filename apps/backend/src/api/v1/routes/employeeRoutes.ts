import { Router } from "express";
import employeeController from "../controllers/employeeController.js";
import requireApiAuth from "../middleware/requireApiAuth.js";

const router = Router();

router.get("/", employeeController.getDepartments);

router.post(
  "/",
  requireApiAuth,
  employeeController.createEmployee
);

export default router;