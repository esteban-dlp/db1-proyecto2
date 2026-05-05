# Modelo Relacional

## Tablas y atributos clave

| Tabla                | PK                     | FK(s)                                   |
|----------------------|------------------------|-----------------------------------------|
| categoria            | id_categoria           | —                                       |
| proveedor            | id_proveedor           | —                                       |
| producto             | id_producto            | id_categoria → categoria                |
| cliente              | id_cliente             | —                                       |
| empleado             | id_empleado            | —                                       |
| venta                | id_venta               | id_cliente → cliente, id_empleado → empleado |
| detalle_venta        | id_detalle_venta       | id_venta → venta, id_producto → producto |
| producto_proveedor   | id_producto_proveedor  | id_producto → producto, id_proveedor → proveedor |
| usuario              | id_usuario             | —                                       |

## Notación relacional

```
categoria(id_categoria*, nombre, descripcion)

proveedor(id_proveedor*, nombre, telefono, correo, direccion)

producto(id_producto*, nombre, descripcion, precio_venta, stock_actual,
         stock_minimo, id_categoria#)

cliente(id_cliente*, nombres, apellidos, telefono, correo, nit)

empleado(id_empleado*, nombres, apellidos, puesto, telefono, correo)

venta(id_venta*, fecha_hora, total, metodo_pago, id_cliente#, id_empleado#)

detalle_venta(id_detalle_venta*, cantidad, precio_unitario, subtotal,
              id_venta#, id_producto#)

producto_proveedor(id_producto_proveedor*, precio_compra_referencia,
                   id_producto#, id_proveedor#)

usuario(id_usuario*, username, password_hash, rol)
```

`*` = Clave primaria  |  `#` = Clave foránea
