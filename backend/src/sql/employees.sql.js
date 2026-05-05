const SQL = {
  findAll: `
    SELECT id_empleado, nombres, apellidos, puesto, telefono, correo
    FROM   empleado
    ORDER  BY apellidos, nombres
  `,
};

module.exports = SQL;
