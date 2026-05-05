# Diagrama Entidad-Relación — Ferretería La Confianza

Basado en el DER original entregado (DER_Entregable_Esteban_de_la_Pena_24171).

```mermaid
erDiagram
    CATEGORIA {
        int  id_categoria PK
        varchar nombre
        text descripcion
    }

    PROVEEDOR {
        int     id_proveedor PK
        varchar nombre
        varchar telefono
        varchar correo
        text    direccion
    }

    PRODUCTO {
        int          id_producto PK
        varchar      nombre
        text         descripcion
        numeric      precio_venta
        int          stock_actual
        int          stock_minimo
        int          id_categoria FK
    }

    CLIENTE {
        int     id_cliente PK
        varchar nombres
        varchar apellidos
        varchar telefono
        varchar correo
        varchar nit
    }

    EMPLEADO {
        int     id_empleado PK
        varchar nombres
        varchar apellidos
        varchar puesto
        varchar telefono
        varchar correo
    }

    VENTA {
        int       id_venta PK
        timestamp fecha_hora
        numeric   total
        varchar   metodo_pago
        int       id_cliente  FK
        int       id_empleado FK
    }

    DETALLE_VENTA {
        int     id_detalle_venta PK
        int     cantidad
        numeric precio_unitario
        numeric subtotal
        int     id_venta     FK
        int     id_producto  FK
    }

    PRODUCTO_PROVEEDOR {
        int     id_producto_proveedor PK
        numeric precio_compra_referencia
        int     id_producto  FK
        int     id_proveedor FK
    }

    USUARIO {
        int     id_usuario PK
        varchar username
        text    password_hash
        varchar rol
    }

    CATEGORIA       ||--o{ PRODUCTO          : "tiene"
    PRODUCTO        ||--o{ DETALLE_VENTA     : "aparece en"
    PRODUCTO        ||--o{ PRODUCTO_PROVEEDOR: "suministrado por"
    PROVEEDOR       ||--o{ PRODUCTO_PROVEEDOR: "suministra"
    CLIENTE         ||--o{ VENTA             : "realiza"
    EMPLEADO        ||--o{ VENTA             : "atiende"
    VENTA           ||--o{ DETALLE_VENTA     : "contiene"
```

## Cardinalidades

| Relación                        | Tipo  |
|---------------------------------|-------|
| CATEGORIA → PRODUCTO            | 1 : N |
| CLIENTE → VENTA                 | 1 : N |
| EMPLEADO → VENTA                | 1 : N |
| VENTA → DETALLE_VENTA           | 1 : N |
| PRODUCTO → DETALLE_VENTA        | 1 : N |
| PRODUCTO → PRODUCTO_PROVEEDOR   | 1 : N |
| PROVEEDOR → PRODUCTO_PROVEEDOR  | 1 : N |
