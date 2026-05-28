const router = require("express").Router();

const assignmentController = require("../controllers/assignment.controller");
const auth = require("../middleware/auth.middleware");
const upload = require("../middleware/upload.middleware");

router.get("/", assignmentController.getAssignments);
router.get("/:id", assignmentController.getAssignmentById);

router.post(
  "/",
  auth,
  upload.single("file"),
  assignmentController.createAssignment
);

router.put("/:id", auth, assignmentController.updateAssignment);
router.delete("/:id", auth, assignmentController.deleteAssignment);

module.exports = router;