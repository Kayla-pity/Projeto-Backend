const pool = require("../config/db");

const getAll = async () => {
  const result = await pool.query("SELECT * FROM cursos ORDER BY nome_curso");
  return result.rows;
};

const getById = async (id) => {
  const result = await pool.query("SELECT * FROM cursos WHERE id = $1", [id]);
  return result.rows[0];
};

const create = async (nome_curso) => {
  const result = await pool.query(
    "INSERT INTO cursos (nome_curso) VALUES ($1) RETURNING *",
    [nome_curso]
  );
  return result.rows[0];
};

const update = async (id, nome_curso) => {
  const result = await pool.query(
    "UPDATE cursos SET nome_curso = $1 WHERE id = $2 RETURNING *",
    [nome_curso, id]
  );
  return result.rows[0];
};

const remove = async (id) => {
  const result = await pool.query("DELETE FROM cursos WHERE id = $1 RETURNING *", [id]);
  return result.rows[0];
};

const countCursosAssociados = async (id) => {
  const result = await pool.query(
    "SELECT COUNT(*) FROM cursos WHERE id = $1",
    [id]
  );
  return parseInt(result.rows[0].count);
};

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove,
  countCursosAssociados,
};