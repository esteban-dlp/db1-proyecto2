# Normalización — Ferretería La Confianza

## Primera Forma Normal (1FN)

**Regla:** Todos los atributos deben ser atómicos y cada tabla debe tener una PK.

**Evidencia:**
- Todos los atributos contienen valores atómicos (no hay listas ni grupos repetitivos).
- Ejemplo: `cliente` almacena `nombres` y `apellidos` como columnas separadas.
- Cada tabla tiene `SERIAL PRIMARY KEY`.
- La relación N:M entre `producto` y `proveedor` se descompone en la tabla `producto_proveedor`, eliminando grupos repetitivos.

✅ **Cumple 1FN.**

---

## Segunda Forma Normal (2FN)

**Regla:** Debe cumplir 1FN y cada atributo no-clave depende completamente de toda la PK (sin dependencias parciales). Solo aplica a tablas con PK compuesta.

**Análisis de `detalle_venta`:**
- PK: `id_detalle_venta` (surrogate, no compuesta)
- Todos los atributos (`cantidad`, `precio_unitario`, `subtotal`) dependen de `id_detalle_venta`.
- `precio_unitario` se almacena al momento de la venta (no depende solo de `id_producto`), evitando inconsistencias históricas.

**Análisis de `producto_proveedor`:**
- PK: `id_producto_proveedor` (surrogate)
- `precio_compra_referencia` depende de la combinación (producto, proveedor), no de uno solo.
- UNIQUE constraint en (id_producto, id_proveedor) garantiza integridad.

✅ **Cumple 2FN.**

---

## Tercera Forma Normal (3FN)

**Regla:** Debe cumplir 2FN y no debe haber dependencias transitivas (atributos no-clave dependiendo de otros atributos no-clave).

**Dependencias funcionales principales:**

```
id_categoria  → nombre_categoria, descripcion_categoria
id_producto   → nombre, precio_venta, stock_actual, stock_minimo, id_categoria
id_cliente    → nombres, apellidos, telefono, correo, nit
id_empleado   → nombres, apellidos, puesto, telefono, correo
id_venta      → fecha_hora, total, metodo_pago, id_cliente, id_empleado
id_detalle    → cantidad, precio_unitario, subtotal, id_venta, id_producto
```

**No existen dependencias transitivas:**
- El nombre de la categoría NO está en `producto`; se obtiene vía JOIN con `categoria`.
- El nombre del cliente NO está en `venta`; se obtiene vía JOIN con `cliente`.
- El precio de venta en `detalle_venta` es una copia histórica, no una referencia transitiva.

✅ **Cumple 3FN.**
