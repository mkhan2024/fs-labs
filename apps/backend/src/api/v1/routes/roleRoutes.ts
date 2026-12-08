import { Router } from "express";
import roleController from "../controllers/roleController.js";
import requireApiAuth from "../middleware/requireApiAuth.js";

const router = Router();

router.get("/", roleController.getRoles);

router.post(
  "/",
  requireApiAuth,
  roleController.createRole
);

export default router;