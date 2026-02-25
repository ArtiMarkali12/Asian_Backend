const express = require("express");
const router = express.Router();
const nssController = require("../controllers/nss.controller");

router.post("/", nssController.createNSS);
router.get("/", nssController.getAllNSS);
router.get("/:id", nssController.getNSSById);
router.put("/:id", nssController.updateNSS);
router.delete("/:id", nssController.deleteNSS);

module.exports = router;