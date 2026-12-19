const express = require("express");

const {
    getFullProfile
} = require("../controllers/profile.full.controller");

const authMiddleware = require("../middleware/auth.middleware");

const router = express.Router();

router.get("/full", authMiddleware, getFullProfile);

module.exports = router;