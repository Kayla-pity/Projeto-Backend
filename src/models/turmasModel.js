const pool = require("../config/db");

const getAll = async () => {
  const result = await pool.query("SELECT * FROM turma ORDER BY id_turma");
  return result.rows;
};

const getById = async (id_turma) => {
  const result = await pool.query("SELECT * FROM turma WHERE id_turma = $1", [id_turma]);
  return result.rows[0];
};

const create = async (id_curso, ano_letivo, periodo) => {
  const result = await pool.query(
    "INSERT INTO turma (id_curso, ano_letivo, periodo) VALUES ($1, $2, $3) RETURNING *",
    [id_curso, ano_letivo, periodo]
  );
  return result.rows[0];
};

const update = async (id_turma, id_curso, ano_letivo, periodo) => {
  const result = await pool.query(
    "UPDATE turma SET id_curso = $1, ano_letivo = $2, periodo = $3 WHERE id_turma = $4 RETURNING *",
    [id_curso, ano_letivo, periodo, id_turma]
  );
  return result.rows[0];
};

const remove = async (id_turma) => {
  const result = await pool.query("DELETE FROM turma WHERE id_turma = $1 RETURNING *", [id_turma]);
  return result.rows[0];
};

const countAlunosAssociados = async (id_turma) => {
  const result = await pool.query(
    "SELECT COUNT(*) FROM alunos WHERE id_turma = $1",
    [id_turma]
  );
  return parseInt(result.rows[0].count);
};

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove,
  countAlunosAssociados,
};