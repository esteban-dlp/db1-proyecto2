const SQL = {
  findAll: `
    SELECT id_cliente, nombres, apellidos, telefono, correo, nit
    FROM   cliente
    ORDER  BY apellidos, nombres
  `,

  findById: `
    SELECT id_cliente, nombres, apellidos, telefono, correo, nit
    FROM   cliente
    WHERE  id_cliente = $1
  `,

  create: `
    INSERT INTO cliente (nombres, apellidos, telefono, correo, nit)
    VALUES ($1, $2, $3, $4, $5)
    RETURNING *
  `,

  update: `
    UPDATE cliente
    SET    nombres   = $1,
           apellidos = $2,
           telefono  = $3,
           correo    = $4,
           nit       = $5
    WHERE  id_cliente = $6
    RETURNING *
  `,

  remove: `
    DELETE FROM cliente WHERE id_cliente = $1 RETURNING id_cliente
  `,
};

module.exports = SQL;
