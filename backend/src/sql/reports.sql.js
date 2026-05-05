const SQL = {
  // Reporte 1 — JOIN: ventas con cliente y empleado
  salesWithCustomersEmployees: `
    SELECT
      v.id_venta,
      TO_CHAR(v.fecha_hora, 'DD/MM/YYYY HH24:MI') AS fecha_hora,
      v.total,
      v.metodo_pago,
      c.nombres || ' ' || c.apellidos AS cliente,
      c.nit,
      e.nombres || ' ' || e.apellidos AS empleado,
      e.puesto
    FROM   venta    v
    JOIN   cliente  c ON v.id_cliente  = c.id_cliente
    JOIN   empleado e ON v.id_empleado = e.id_empleado
    ORDER  BY v.fecha_hora DESC
  `,

  // Reporte 2 — JOIN: productos con categoría y proveedor
  productsWithCategoryProvider: `
    SELECT
      p.id_producto,
      p.nombre        AS producto,
      p.precio_venta,
      p.stock_actual,
      cat.nombre      AS categoria,
      STRING_AGG(pr.nombre, ', ' ORDER BY pr.nombre) AS proveedores
    FROM   producto          p
    JOIN   categoria         cat ON p.id_categoria  = cat.id_categoria
    LEFT   JOIN producto_proveedor pp ON p.id_producto = pp.id_producto
    LEFT   JOIN proveedor    pr  ON pp.id_proveedor  = pr.id_proveedor
    GROUP  BY p.id_producto, p.nombre, p.precio_venta, p.stock_actual, cat.nombre
    ORDER  BY cat.nombre, p.nombre
  `,

  // Reporte 3 — JOIN: detalle completo de ventas
  fullSalesDetail: `
    SELECT
      dv.id_detalle_venta,
      v.id_venta,
      TO_CHAR(v.fecha_hora, 'DD/MM/YYYY HH24:MI') AS fecha_hora,
      c.nombres || ' ' || c.apellidos AS cliente,
      e.nombres || ' ' || e.apellidos AS empleado,
      p.nombre  AS producto,
      dv.cantidad,
      dv.precio_unitario,
      dv.subtotal,
      v.metodo_pago
    FROM   detalle_venta dv
    JOIN   venta    v  ON dv.id_venta    = v.id_venta
    JOIN   cliente  c  ON v.id_cliente   = c.id_cliente
    JOIN   empleado e  ON v.id_empleado  = e.id_empleado
    JOIN   producto p  ON dv.id_producto = p.id_producto
    ORDER  BY v.fecha_hora DESC, dv.id_detalle_venta
  `,

  // Reporte 4 — Subquery: productos con precio mayor al promedio
  productsAboveAvgPrice: `
    SELECT
      id_producto,
      nombre,
      precio_venta,
      stock_actual,
      ROUND((SELECT AVG(precio_venta) FROM producto), 2) AS precio_promedio
    FROM   producto
    WHERE  precio_venta > (SELECT AVG(precio_venta) FROM producto)
    ORDER  BY precio_venta DESC
  `,

  // Reporte 5 — Subquery EXISTS: clientes con al menos una compra
  customersWithSales: `
    SELECT
      c.id_cliente,
      c.nombres,
      c.apellidos,
      c.telefono,
      c.correo,
      c.nit
    FROM  cliente c
    WHERE EXISTS (
      SELECT 1 FROM venta v WHERE v.id_cliente = c.id_cliente
    )
    ORDER BY c.apellidos, c.nombres
  `,

  // Reporte 6 — GROUP BY / HAVING: productos con unidades vendidas
  productsSoldGrouped: `
    SELECT
      p.id_producto,
      p.nombre,
      SUM(dv.cantidad)             AS total_unidades,
      COUNT(dv.id_detalle_venta)   AS veces_vendido,
      SUM(dv.subtotal)             AS ingresos_total
    FROM   producto      p
    JOIN   detalle_venta dv ON p.id_producto = dv.id_producto
    GROUP  BY p.id_producto, p.nombre
    HAVING SUM(dv.cantidad) > 0
    ORDER  BY total_unidades DESC
  `,

  // Reporte 7 — CTE: ranking productos más vendidos
  topProductsCte: `
    WITH ventas_por_producto AS (
      SELECT
        p.id_producto,
        p.nombre          AS producto,
        cat.nombre        AS categoria,
        SUM(dv.cantidad)  AS total_vendido,
        SUM(dv.subtotal)  AS ingresos
      FROM   producto      p
      JOIN   categoria     cat ON p.id_categoria  = cat.id_categoria
      JOIN   detalle_venta dv  ON p.id_producto   = dv.id_producto
      GROUP  BY p.id_producto, p.nombre, cat.nombre
    )
    SELECT
      ROW_NUMBER() OVER (ORDER BY total_vendido DESC) AS ranking,
      producto,
      categoria,
      total_vendido,
      ingresos
    FROM  ventas_por_producto
    ORDER BY ranking
  `,

  // Reporte 8 — VIEW: resumen de ventas
  salesSummaryView: `
    SELECT * FROM vista_resumen_ventas
  `,
};

module.exports = SQL;
