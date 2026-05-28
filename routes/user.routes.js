const router = require("express").Router();

const userController = require("../controllers/user.controller");
const auth = require("../middleware/auth.middleware");
const role = require("../middleware/role.middleware");

router.get("/", auth, role(["admin"]), userController.getAllUsers);

router.get("/:id", auth, userController.getUserById);

router.put("/:id", auth, userController.updateUser);

router.delete("/:id", auth, role(["admin"]), userController.deleteUser);

module.exports = router;