const express = require("express");
const router = express.Router();
const cursosController = require("../controller/cursosController");

router.get("/", cursosController.getAllCursos);
router.get("/:id", cursosController.getCursosById);
router.post("/", cursosController.createCursos);
router.put("/:id", cursosController.updateCursos);
router.delete("/:id", cursosController.deleteCursos);

module.exports = router;
