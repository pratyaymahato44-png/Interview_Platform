import { Router } from "express";
import { protectRoute } from "../middlewares/protectedRoute.middleware.js";
import { createSession, endSession, getActiveSessions, getMyRecentSessions, getSessionById, joinSession } from "../controllers/session.controller.js";

const router = Router()

router.route("/").post(protectRoute, createSession)
router.route("/active").get(protectRoute, getActiveSessions)
router.route("/my-recent").get(protectRoute, getMyRecentSessions)
router.route("/:id").get(protectRoute, getSessionById)

router.route("/:id/join").post(protectRoute,joinSession)
router.route("/:id/end").post(protectRoute, endSession)

export default router