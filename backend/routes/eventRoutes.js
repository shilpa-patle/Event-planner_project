const express = require("express");
const router = express.Router();
const {
  getEvents,
  createEvent,
  updateEvent,
  deleteEvent
} = require("../controllers/eventController");

router.get("/", getEvents);
router.post("/", createEvent);
router.put("/:id", updateEvent);   // ✅ Update
router.delete("/:id", deleteEvent); // ✅ Delete

module.exports = router;
