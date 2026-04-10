const express = require("express");
const router = express.Router();
const alunosController = require("../controller/alunosController");

router.get("/", alunosController.getAllAlunos);
router.get("/:id_aluno", alunosController.getAlunosById);
router.get("/turma/:id_turma", alunosController.getAlunosByTurma);
router.post("/", alunosController.createAlunos);
router.put("/:id_aluno", alunosController.updateAlunos);
router.delete("/:id_aluno", alunosController.deleteAlunos);

module.exports = router;