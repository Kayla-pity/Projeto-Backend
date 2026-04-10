const cursosModel = require("../models/cursosModel");

const getAllCursos = async (req, res) => {
  try {
    const cursos = await cursosModel.getAll();
    res.status(200).json(cursos);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensagem: "Erro interno do servidor" });
  }
};

const getCursosById = async (req, res) => {
  const { id } = req.params;
  try {
    const cursos = await cursosModel.getById(id);
    if (cursos) {
      res.status(200).json(cursos);
    } else {
      res.status(404).json({ mensagem: `Curso ${id} não encontrado` });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensagem: "Erro interno do servidor" });
  }
};

const createCursos = async (req, res) => {
  const { nome_curso } = req.body;
  if (!nome_curso) {
    return res.status(400).json({ mensagem: "O nome do curso é obrigatório" });
  }
  try {
    const novocursos = await cursosModel.create(nome_curso);
    res.status(201).json(novocursos);
  } catch (error) {
    console.error(error);
    if (error.code === "23505") {
      return res.status(409).json({ mensagem: "Curso com este nome já existe" });
    }
    res.status(500).json({ mensagem: "Erro interno do servidor" });
  }
};

const updateCursos = async (req, res) => {
  const { id } = req.params;
  const { nome_curso } = req.body;
  if (!nome_curso) {
    return res.status(400).json({ mensagem: "O nome do curso é obrigatório" });
  }
  try {
    const cursosAtualizada = await cursosModel.update(id, nome_curso);
    if (cursosAtualizada) {
      res.status(200).json(cursosAtualizada);
    } else {
      res.status(404).json({ mensagem: `Curso ${id} não encontrado` });
    }
  } catch (error) {
    console.error(error);
    if (error.code === "23505") {
      return res.status(409).json({ mensagem: "Curso com este nome já existe" });
    }
    res.status(500).json({ mensagem: "Erro interno do servidor" });
  }
};

const deleteCursos = async (req, res) => {
  const { id } = req.params;
  try {
    const registrosAssociados = await cursosModel.countCursosAssociados(id);
    if (registrosAssociados > 0) {
      return res.status(409).json({
        mensagem: `Não é possível remover o curso ${id} pois existem registros associados a ele.`,
      });
    }

    const cursosRemovida = await cursosModel.remove(id);
    if (cursosRemovida) {
      res.status(200).json({ mensagem: `Curso ${id} removido com sucesso` });
    } else {
      res.status(404).json({ mensagem: `Curso ${id} não encontrado` });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensagem: "Erro interno do servidor" });
  }
};

module.exports = {
  getAllCursos,
  getCursosById,
  createCursos,
  updateCursos,
  deleteCursos,
};