import { Router } from "express";
const router = Router();

import { homeRoute, adminHomeRoute, guestRoute } from "../render/render.js";
import ensureAuthenticated from "../middlewares/auth.js";
import { isAdmin } from "../middlewares/isAdmin.js";
import cacheMiddleware from "../middlewares/cacheMiddleware.js"

// Home Page Route
router.get("/", cacheMiddleware, guestRoute);
router.get("/home", cacheMiddleware, homeRoute);
router.get("/admin-home", ensureAuthenticated, isAdmin, cacheMiddleware, adminHomeRoute);

export default router
