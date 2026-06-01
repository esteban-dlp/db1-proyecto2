import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useState, createContext, useContext } from 'react';
import Login     from './pages/Login.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Products  from './pages/Products.jsx';
import Customers from './pages/Customers.jsx';
import Sales     from './pages/Sales.jsx';
import Reports   from './pages/Reports.jsx';
import Navbar    from './components/Navbar.jsx';

export const AuthContext = createContext(null);

export function useAuth() { return useContext(AuthContext); }

// Protege una ruta: redirige a /login si no hay sesión
function PrivateRoute({ children }) {
  const { token } = useAuth();
  return token ? children : <Navigate to="/login" replace />;
}

// Protege una ruta por rol: muestra 403 si el rol no está permitido
function RoleRoute({ children, roles }) {
  const { token, user } = useAuth();
  if (!token) return <Navigate to="/login" replace />;
  if (!roles.includes(user?.rol)) {
    return (
      <div className="page" style={{ textAlign: 'center', paddingTop: 80 }}>
        <h2 style={{ fontSize: 48, marginBottom: 16 }}>🚫</h2>
        <h3>Acceso denegado</h3>
        <p className="text-muted">
          Tu rol <strong>{user?.rol}</strong> no tiene permiso para acceder a esta sección.
        </p>
        <a href="/" className="btn btn-primary" style={{ marginTop: 20, display: 'inline-block' }}>
          Volver al inicio
        </a>
      </div>
    );
  }
  return children;
}

export default function App() {
  const [token, setToken] = useState(() => localStorage.getItem('token') || '');
  const [user,  setUser]  = useState(() => {
    try { return JSON.parse(localStorage.getItem('user') || 'null'); } catch { return null; }
  });

  function doLogin(tok, usr) {
    localStorage.setItem('token', tok);
    localStorage.setItem('user', JSON.stringify(usr));
    setToken(tok);
    setUser(usr);
  }

  function doLogout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken('');
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ token, user, doLogin, doLogout }}>
      <BrowserRouter>
        {token && <Navbar />}
        <Routes>
          <Route path="/login" element={!token ? <Login /> : <Navigate to="/" replace />} />

          <Route path="/" element={<PrivateRoute><Dashboard /></PrivateRoute>} />

          {/* Productos: todos los roles autenticados pueden ver, solo admin/gerente pueden editar */}
          <Route path="/products" element={
            <RoleRoute roles={['admin','gerente','cajero','bodeguero','reportes']}>
              <Products />
            </RoleRoute>
          } />

          {/* Clientes: admin, gerente, cajero */}
          <Route path="/customers" element={
            <RoleRoute roles={['admin','gerente','cajero']}>
              <Customers />
            </RoleRoute>
          } />

          {/* Ventas: admin, gerente, cajero */}
          <Route path="/sales" element={
            <RoleRoute roles={['admin','gerente','cajero']}>
              <Sales />
            </RoleRoute>
          } />

          {/* Reportes: admin, gerente, reportes */}
          <Route path="/reports" element={
            <RoleRoute roles={['admin','gerente','reportes']}>
              <Reports />
            </RoleRoute>
          } />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthContext.Provider>
  );
}
