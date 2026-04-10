const pool = require("../config/db");

const getAll = async () => {
  const result = await pool.query("SELECT * FROM alunos ORDER BY id_aluno");
  return result.rows;
};

const getById = async (id_aluno) => {
  const result = await pool.query("SELECT * FROM alunos WHERE id_aluno = $1", [id_aluno]);
  return result.rows[0];
};

const getAlunosByTurma = async (id_turma) => {
  const result = await pool.query("SELECT * FROM alunos WHERE id_turma = $1 ORDER BY nome_completo", [id_turma]);
  return result.rows;
};

const create = async (id_turma, nome_completo, cpf, data_nascimento, email) => {
  const result = await pool.query(
    "INSERT INTO alunos (id_turma, nome_completo, cpf, data_nascimento, email) VALUES ($1, $2, $3, $4, $5) RETURNING *",
    [id_turma, nome_completo, cpf, data_nascimento, email]
  );
  return result.rows[0];
};

const update = async (id_aluno, id_turma, nome_completo, cpf, data_nascimento, email) => {
  const result = await pool.query(
    "UPDATE alunos SET id_turma = $1, nome_completo = $2, cpf = $3, data_nascimento = $4, email = $5 WHERE id_aluno = $6 RETURNING *",
    [id_turma, nome_completo, cpf, data_nascimento, email, id_aluno]
  );
  return result.rows[0];
};

const remove = async (id_aluno) => {
  const result = await pool.query("DELETE FROM alunos WHERE id_aluno = $1 RETURNING *", [id_aluno]);
  return result.rows[0];
};

module.exports = {
  getAll,
  getById,
  getAlunosByTurma,
  create,
  update,
  remove
};