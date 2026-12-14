import express from "express";

import {
    checkAvailability,
    createReservation
} from "../controllers/bookingController.js";

const router = express.Router();

router.get("/availability", checkAvailability);
router.post("/create", createReservation);

export default router;