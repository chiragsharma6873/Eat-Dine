
import express from "express";

import {
    createReview,
    getApprovedReviews,
    getAllReviews,
    updateReviewStatus
} from "../controllers/reviewController.js";

const router = express.Router();

// Public routes
router.post("/", createReview);
router.get("/", getApprovedReviews);

// Admin routes
router.get("/admin", getAllReviews);
router.patch("/:id/status", updateReviewStatus);

export default router;
