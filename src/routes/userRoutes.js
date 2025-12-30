const express = require("express");
const router = express.Router();
const authRole = require("../middlewares/roleMiddleware");
const verifyToken = require("../middlewares/authMiddleware");

router.get("/admin", verifyToken, authRole("admin"), (req, res) => {
  res.json({ message: "Admin" });
});

router.get("/manager", verifyToken, authRole("manager", "admin"), (req, res) => {
  res.json({ message: "Manager" });
});

router.get(
  "/user",
  verifyToken,
  authRole("user", "admin", "manager"),
  (req, res) => {   
    res.json({ message: "User" });
  }
);

module.exports = router;
