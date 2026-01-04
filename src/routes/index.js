const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
    res.success({ message: "Welcome to API" });
});

module.exports = router;
