const SQL = {
  findAll: `
    SELECT id_categoria, nombre, descripcion
    FROM   categoria
    ORDER  BY nombre
  `,
};

module.exports = SQL;
