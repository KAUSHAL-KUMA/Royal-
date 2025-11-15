import express from "express";
import {
    createHimalayan,
    getAllHimalayan,
    getHimalayanById,
    updateHimalayan,
    deleteHimalayan,
    getHimalayanByVariant,
    getHimalayanByAvailability
} from "../controller/himalayanController.js";

const router = express.Router();

// Create a new Himalayan bike
router.post("/", createHimalayan);

// Get Himalayan bikes by variant (must come before /:id)
router.get("/variant/:variant", getHimalayanByVariant);

// Get Himalayan bikes by availability (must come before /:id)
router.get("/availability/:availability", getHimalayanByAvailability);

// Get all Himalayan bikes
router.get("/", getAllHimalayan);

// Get Himalayan bike by ID
router.get("/:id", getHimalayanById);

// Update Himalayan bike by ID
router.put("/:id", updateHimalayan);

// Delete Himalayan bike by ID
router.delete("/:id", deleteHimalayan);

export default router;

