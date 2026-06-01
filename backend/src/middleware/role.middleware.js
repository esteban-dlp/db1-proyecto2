// Middleware de autorización por rol.
// Uso: requireRole('admin', 'gerente') — permite solo esos roles.
function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: 'No autenticado' });
    }
    if (!roles.includes(req.user.rol)) {
      return res.status(403).json({
        error: `Acceso denegado. Se requiere uno de estos roles: ${roles.join(', ')}. Tu rol actual es: ${req.user.rol}`,
      });
    }
    next();
  };
}

module.exports = requireRole;
