const express = require("express");
const router = express.Router();
const turmasController = require("../controller/turmasController");

router.get("/", turmasController.getAllTurmas);
router.get("/:id_turma", turmasController.getTurmasById);
router.post("/", turmasController.createTurmas);
router.put("/:id_turma", turmasController.updateTurmas);
router.delete("/:id_turma", turmasController.deleteTurmas);

module.exports = router;
