const express = require("express");
const router = express.Router();
const { generateProfile } = require("../controllers/aiController");
const validateProfileInput = require("../middleware/validateInput");

router.post("/generate", validateProfileInput, generateProfile);

module.exports = router;