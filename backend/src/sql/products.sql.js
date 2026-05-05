const SQL = {
  findAll: `
    SELECT p.id_producto, p.nombre, p.descripcion,
           p.precio_venta, p.stock_actual, p.stock_minimo,
           p.id_categoria, c.nombre AS categoria
    FROM   producto p
    JOIN   categoria c ON p.id_categoria = c.id_categoria
    ORDER  BY p.nombre
  `,

  findById: `
    SELECT p.id_producto, p.nombre, p.descripcion,
           p.precio_venta, p.stock_actual, p.stock_minimo,
           p.id_categoria, c.nombre AS categoria
    FROM   producto p
    JOIN   categoria c ON p.id_categoria = c.id_categoria
    WHERE  p.id_producto = $1
  `,

  create: `
    INSERT INTO producto (nombre, descripcion, precio_venta, stock_actual, stock_minimo, id_categoria)
    VALUES ($1, $2, $3, $4, $5, $6)
    RETURNING *
  `,

  update: `
    UPDATE producto
    SET    nombre       = $1,
           descripcion  = $2,
           precio_venta = $3,
           stock_actual = $4,
           stock_minimo = $5,
           id_categoria = $6
    WHERE  id_producto  = $7
    RETURNING *
  `,

  remove: `
    DELETE FROM producto WHERE id_producto = $1 RETURNING id_producto
  `,
};

module.exports = SQL;
