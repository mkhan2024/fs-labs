import express from "express";
import cors from "cors";
import morgan from "morgan";
import { clerkMiddleware } from "@clerk/express";
import { corsOptions, allowedOrigins } from "./config/cors.js";
import employeeRoutes from "./api/v1/routes/employeeRoutes.js";
import roleRoutes from "./api/v1/routes/roleRoutes.js";

const app = express();

app.use(morgan("dev"));
app.use(cors(corsOptions));

app.use(
  clerkMiddleware({
    authorizedParties: allowedOrigins,
  })
);

app.use(express.json());

app.get("/", (_req, res) => {
  res.send("Pixell River Financial API is running");
});

app.use("/api/v1/employees", employeeRoutes);
app.use("/api/v1/roles", roleRoutes);

export default app;