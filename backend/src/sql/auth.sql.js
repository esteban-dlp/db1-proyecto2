const SQL = {
  login: `
    SELECT id_usuario, username, rol
    FROM   usuario
    WHERE  username      = $1
      AND  password_hash = crypt($2, password_hash)
  `,
};

module.exports = SQL;
