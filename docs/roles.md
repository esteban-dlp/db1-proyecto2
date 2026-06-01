# Esquema de Roles — Proyecto 3

## Roles definidos en el DBMS

Los siguientes 5 roles se crean mediante `CREATE ROLE` en `database/init/04_roles_permisos.sql`.  
Los permisos se asignan con `GRANT` y se restringen con `REVOKE`.

---

### 1. `rol_admin`
**Descripción:** Acceso total al sistema. Puede realizar cualquier operación en todas las tablas.

| Tabla / Objeto | SELECT | INSERT | UPDATE | DELETE |
|----------------|--------|--------|--------|--------|
| Todas las tablas | ✅ | ✅ | ✅ | ✅ |
| Todas las secuencias | ✅ | — | ✅ | — |
| Todas las funciones | ✅ | — | — | — |

---

### 2. `rol_gerente`
**Descripción:** Gestión del catálogo de productos, clientes y empleados. Puede leer ventas pero no eliminarlas. No puede modificar usuarios.

| Tabla | SELECT | INSERT | UPDATE | DELETE |
|-------|--------|--------|--------|--------|
| `producto` | ✅ | ✅ | ✅ | ✅ |
| `categoria` | ✅ | ✅ | ✅ | ✅ |
| `proveedor` | ✅ | ✅ | ✅ | ✅ |
| `producto_proveedor` | ✅ | ✅ | ✅ | ✅ |
| `cliente` | ✅ | ✅ | ✅ | ✅ |
| `empleado` | ✅ | ✅ | ✅ | ✅ |
| `venta` | ✅ | ✅ | ❌ | ❌ |
| `detalle_venta` | ✅ | ✅ | ❌ | ❌ |
| `usuario` | ✅ | ❌ | ❌ | ❌ |
| `vista_resumen_ventas` | ✅ | — | — | — |

---

### 3. `rol_cajero`
**Descripción:** Consulta del catálogo para atención al cliente. Puede registrar nuevas ventas y actualizar el stock al vender.

| Tabla | SELECT | INSERT | UPDATE | DELETE |
|-------|--------|--------|--------|--------|
| `producto` | ✅ | ❌ | stock_actual únicamente | ❌ |
| `categoria` | ✅ | ❌ | ❌ | ❌ |
| `cliente` | ✅ | ❌ | ❌ | ❌ |
| `empleado` | ✅ | ❌ | ❌ | ❌ |
| `venta` | ✅ | ✅ | ❌ | ❌ |
| `detalle_venta` | ✅ | ✅ | ❌ | ❌ |

---

### 4. `rol_bodeguero`
**Descripción:** Gestión física del inventario. Solo puede leer el catálogo de productos y actualizar cantidades de stock.

| Tabla | SELECT | INSERT | UPDATE | DELETE |
|-------|--------|--------|--------|--------|
| `producto` | ✅ | ❌ | stock_actual, stock_minimo | ❌ |
| `categoria` | ✅ | ❌ | ❌ | ❌ |
| `proveedor` | ✅ | ❌ | ❌ | ❌ |
| `producto_proveedor` | ✅ | ❌ | ❌ | ❌ |
| Todas las demás | ❌ | ❌ | ❌ | ❌ |

---

### 5. `rol_reportes`
**Descripción:** Analista con acceso de solo lectura a todas las tablas y vistas para generación de reportes e inteligencia de negocio.

| Tabla / Vista | SELECT | INSERT | UPDATE | DELETE |
|---------------|--------|--------|--------|--------|
| Todas las tablas | ✅ | ❌ | ❌ | ❌ |
| `vista_resumen_ventas` | ✅ | — | — | — |

---

## Usuarios de prueba por rol

| Usuario | Contraseña | Rol de App | Rol de DBMS |
|---------|------------|-----------|-------------|
| `admin` | `admin123` | admin | rol_admin |
| `gerente1` | `gerente123` | gerente | rol_gerente |
| `cajero1` | `cajero123` | cajero | rol_cajero |
| `bodeguero1` | `bodega123` | bodeguero | rol_bodeguero |
| `reportes1` | `rep123` | reportes | rol_reportes |

---

## Permisos de interfaz por rol

| Módulo | admin | gerente | cajero | bodeguero | reportes |
|--------|-------|---------|--------|-----------|---------|
| Ver Productos | ✅ | ✅ | ✅ | ✅ | ✅ |
| Crear / Editar Productos | ✅ | ✅ | ❌ | ❌ | ❌ |
| Eliminar Productos | ✅ | ❌ | ❌ | ❌ | ❌ |
| Ver Clientes | ✅ | ✅ | ✅ | ❌ | ❌ |
| Crear / Editar / Eliminar Clientes | ✅ | ✅ | ❌ | ❌ | ❌ |
| Registrar Ventas | ✅ | ✅ | ✅ | ❌ | ❌ |
| Ver Reportes | ✅ | ✅ | ❌ | ❌ | ✅ |

---

## Stored Procedures

Los 5 stored procedures están definidos en `database/init/05_stored_procedures.sql`  
y son invocados desde el backend Node.js mediante `pool.query('CALL sp_nombre(...)')`.

| # | Nombre | Tipo | Parámetros INOUT | Transacción |
|---|--------|------|-----------------|-------------|
| 1 | `sp_registrar_venta` | PROCEDURE | `p_id_venta`, `p_error` | COMMIT / ROLLBACK |
| 2 | `sp_crear_producto` | PROCEDURE | `p_id_resultado`, `p_error` | COMMIT / ROLLBACK |
| 3 | `sp_actualizar_producto` | PROCEDURE | `p_ok`, `p_error` | COMMIT / ROLLBACK |
| 4 | `sp_crear_cliente` | PROCEDURE | `p_id_cliente`, `p_error` | COMMIT / ROLLBACK |
| 5 | `sp_eliminar_producto` | PROCEDURE | `p_ok`, `p_error` | COMMIT / ROLLBACK |

- **`sp_registrar_venta`**: Cubre el requisito de transacción con ROLLBACK dentro del SP.
- **`sp_crear_producto`** y **`sp_crear_cliente`**: Cubren el requisito de parámetros INOUT y manejo de excepciones (`EXCEPTION WHEN OTHERS`).

---

## ORM — Sequelize

Sequelize (v6) se utiliza en las siguientes operaciones CRUD:

| Operación | Entidad | Método Sequelize |
|-----------|---------|-----------------|
| Listar productos | Producto | `Producto.findAll()` con include Categoria |
| Obtener producto por ID | Producto | `Producto.findByPk(id)` |
| Listar clientes | Cliente | `Cliente.findAll()` |
| Obtener cliente por ID | Cliente | `Cliente.findByPk(id)` |
| Actualizar cliente | Cliente | `Cliente.update()` |
| Eliminar cliente | Cliente | `Cliente.destroy()` |

Las operaciones de creación/modificación/eliminación de **Productos** van a través de Stored Procedures para demostrar ambas tecnologías.
