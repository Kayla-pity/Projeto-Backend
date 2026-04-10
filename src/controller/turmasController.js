const turmasModel = require("../models/turmasModel");

const getAllTurmas = async (req, res) => {
  try {
    const turmas = await turmasModel.getAll();
    res.status(200).json(turmas);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensagem: "Erro interno do servidor" });
  }
};

const getTurmasById = async (req, res) => {
  const { id_turma } = req.params;
  try {
    const turma = await turmasModel.getById(id_turma);
    if (turma) {
      res.status(200).json(turma);
    } else {
      res.status(404).json({ mensagem: `Turma ${id_turma} não encontrada` });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensagem: "Erro interno do servidor" });
  }
};

const createTurmas = async (req, res) => {
  const { id_curso, ano_letivo, periodo } = req.body;

  if (!id_curso || !ano_letivo || !periodo) {
    return res.status(400).json({ mensagem: "Todos os campos da turma são obrigatórios" });
  }

  try {
    const novaTurma = await turmasModel.create(id_curso, ano_letivo, periodo);
    res.status(201).json(novaTurma);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensagem: "Erro interno do servidor" });
  }
};

const updateTurmas = async (req, res) => {
  const { id_turma } = req.params;
  const { id_curso, ano_letivo, periodo } = req.body;

  if (!id_curso || !ano_letivo || !periodo) {
    return res.status(400).json({ mensagem: "Todos os campos da turma são obrigatórios" });
  }

  try {
    const turmaAtualizada = await turmasModel.update(id_turma, id_curso, ano_letivo, periodo);
    if (turmaAtualizada) {
      res.status(200).json(turmaAtualizada);
    } else {
      res.status(404).json({ mensagem: `Turma ${id_turma} não encontrada` });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensagem: "Erro interno do servidor" });
  }
};

const deleteTurmas = async (req, res) => {
  const { id_turma } = req.params;
  try {
    const turmaRemovida = await turmasModel.remove(id_turma);
    if (turmaRemovida) {
      res.status(200).json({ mensagem: `Turma ${id_turma} removida com sucesso` });
    } else {
      res.status(404).json({ mensagem: `Turma ${id_turma} não encontrada` });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensagem: "Erro interno do servidor" });
  }
};

module.exports = {
  getAllTurmas,
  getTurmasById,
  createTurmas,
  updateTurmas,
  deleteTurmas
};