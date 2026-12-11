const express = require("express");
const router = express.Router();
const { authenticate } = require("../middleware/authMiddleware");
const { requirePermission } = require("../middleware/requirePermission");
const roleController = require("../controllers/roleController");

router.get("/", authenticate, requirePermission("staff.roles"), roleController.listRoles);
router.post("/", authenticate, requirePermission("staff.roles"), roleController.createRole);
router.put("/:roleId", authenticate, requirePermission("staff.roles"), roleController.updateRole);
router.delete("/:roleId", authenticate, requirePermission("staff.roles"), roleController.deleteRole);

module.exports = router;