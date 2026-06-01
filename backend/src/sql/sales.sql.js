const SQL = {
  lockProduct: `
    SELECT id_producto, nombre, stock_actual, precio_venta
    FROM   producto
    WHERE  id_producto = $1
    FOR UPDATE
  `,

  insertVenta: `
    INSERT INTO venta (fecha_hora, total, metodo_pago, id_cliente, id_empleado)
    VALUES (NOW(), $1, $2, $3, $4)
    RETURNING *
  `,

  insertDetalle: `
    INSERT INTO detalle_venta (cantidad, precio_unitario, subtotal, id_venta, id_producto)
    VALUES ($1, $2, $3, $4, $5)
    RETURNING *
  `,

  decrementStock: `
    UPDATE producto
    SET    stock_actual = stock_actual - $1
    WHERE  id_producto  = $2
  `,

  findById: `
    SELECT v.id_venta, v.fecha_hora, v.total, v.metodo_pago,
           v.id_cliente, v.id_empleado,
           c.nombres || ' ' || c.apellidos AS cliente,
           e.nombres || ' ' || e.apellidos AS empleado
    FROM   venta v
    JOIN   cliente  c ON v.id_cliente  = c.id_cliente
    JOIN   empleado e ON v.id_empleado = e.id_empleado
    WHERE  v.id_venta = $1
  `,

  findRecent: `
    SELECT v.id_venta, v.fecha_hora, v.total, v.metodo_pago,
           c.nombres || ' ' || c.apellidos AS cliente,
           e.nombres || ' ' || e.apellidos AS empleado
    FROM   venta v
    JOIN   cliente  c ON v.id_cliente  = c.id_cliente
    JOIN   empleado e ON v.id_empleado = e.id_empleado
    ORDER  BY v.fecha_hora DESC
    LIMIT  50
  `,
};

module.exports = SQL;
