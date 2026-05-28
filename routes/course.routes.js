const express = require("express");
const router = express.Router();

const courseController = require("../controllers/course.controller");

router.get("/test", (req, res) => {
  res.status(200).json({ message: "Course routes working" });
});
router.post("/", courseController.createCourse);
router.get("/", courseController.getAllCourses);
router.get("/:id", courseController.getCourseById);
router.put("/:id", courseController.updateCourse);
router.delete("/:id", courseController.deleteCourse);

module.exports = router;
