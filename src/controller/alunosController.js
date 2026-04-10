const alunosModel = require("../models/alunosModel");

const getAllAlunos = async (req, res) => {
  try {
    const alunos = await alunosModel.getAll();
    res.status(200).json(alunos);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensagem: "Erro interno do servidor" });
  }
};

const getAlunosById = async (req, res) => {
  const { id_aluno } = req.params;
  try {
    const aluno = await alunosModel.getById(id_aluno);
    if (aluno) {
      res.status(200).json(aluno);
    } else {
      res.status(404).json({ mensagem: `Aluno ${id_aluno} não encontrado` });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensagem: "Erro interno do servidor" });
  }
};

const getAlunosByTurma = async (req, res) => {
  const { id_turma } = req.params;
  try {
    const alunos = await alunosModel.getAlunosByTurma(id_turma);
    res.status(200).json(alunos);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensagem: "Erro interno do servidor" });
  }
};

const createAlunos = async (req, res) => {
  const { id_turma, nome_completo, cpf, data_nascimento, email } = req.body;

  if (!id_turma || !nome_completo || !cpf || !data_nascimento || !email) {
    return res.status(400).json({ mensagem: "Todos os campos do aluno são obrigatórios" });
  }

  try {
    const novoAluno = await alunosModel.create(id_turma, nome_completo, cpf, data_nascimento, email);
    res.status(201).json(novoAluno);
  } catch (error) {
    console.error(error);
    if (error.code === "23505") {
      return res.status(409).json({ mensagem: "Aluno com este CPF/Email já existe" });
    }
    res.status(500).json({ mensagem: "Erro interno do servidor" });
  }
};

const updateAlunos = async (req, res) => {
  const { id_aluno } = req.params;
  const { id_turma, nome_completo, cpf, data_nascimento, email } = req.body;

  if (!id_turma || !nome_completo || !cpf || !data_nascimento || !email) {
    return res.status(400).json({ mensagem: "Todos os campos do aluno são obrigatórios" });
  }

  try {
    const alunoAtualizado = await alunosModel.update(id_aluno, id_turma, nome_completo, cpf, data_nascimento, email);
    if (alunoAtualizado) {
      res.status(200).json(alunoAtualizado);
    } else {
      res.status(404).json({ mensagem: `Aluno ${id_aluno} não encontrado` });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensagem: "Erro interno do servidor" });
  }
};

const deleteAlunos = async (req, res) => {
  const { id_aluno } = req.params;
  try {
    const alunoRemovido = await alunosModel.remove(id_aluno);
    if (alunoRemovido) {
      res.status(200).json({ mensagem: `Aluno ${id_aluno} removido com sucesso` });
    } else {
      res.status(404).json({ mensagem: `Aluno ${id_aluno} não encontrado` });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensagem: "Erro interno do servidor" });
  }
};

module.exports = {
  getAllAlunos,
  getAlunosById,
  getAlunosByTurma,
  createAlunos,
  updateAlunos,
  deleteAlunos
};