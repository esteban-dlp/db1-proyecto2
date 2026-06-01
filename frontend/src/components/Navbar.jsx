import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../App.jsx';
import api from '../services/api.js';

const ALL_LINKS = [
  { to: '/',          label: 'Inicio',   roles: ['admin','gerente','cajero','bodeguero','reportes'] },
  { to: '/products',  label: 'Productos',roles: ['admin','gerente','cajero','bodeguero','reportes'] },
  { to: '/customers', label: 'Clientes', roles: ['admin','gerente','cajero'] },
  { to: '/sales',     label: 'Ventas',   roles: ['admin','gerente','cajero'] },
  { to: '/reports',   label: 'Reportes', roles: ['admin','gerente','reportes'] },
];

const ROLE_LABELS = {
  admin:     'Administrador',
  gerente:   'Gerente',
  cajero:    'Cajero',
  bodeguero: 'Bodeguero',
  reportes:  'Reportes',
};

export default function Navbar() {
  const { user, doLogout } = useAuth();
  const navigate           = useNavigate();

  const links = ALL_LINKS.filter(l => l.roles.includes(user?.rol));

  async function handleLogout() {
    try { await api.post('/auth/logout'); } catch {}
    doLogout();
    navigate('/login');
  }

  return (
    <nav style={{ background: '#1d4ed8', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 56 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
        <span style={{ color: '#fff', fontWeight: 700, fontSize: 16, marginRight: 24 }}>
          🔧 Ferretería La Confianza
        </span>
        {links.map(l => (
          <NavLink key={l.to} to={l.to} end={l.to === '/'}
            style={({ isActive }) => ({
              color: isActive ? '#fff' : '#93c5fd',
              padding: '4px 12px',
              borderRadius: 6,
              fontWeight: isActive ? 600 : 400,
              background: isActive ? 'rgba(255,255,255,.15)' : 'transparent',
              fontSize: 14,
            })}>
            {l.label}
          </NavLink>
        ))}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <span style={{ color: '#93c5fd', fontSize: 13 }}>
          {user?.username}
          <span style={{ marginLeft: 6, background: 'rgba(255,255,255,.15)', borderRadius: 4, padding: '1px 6px', fontSize: 11 }}>
            {ROLE_LABELS[user?.rol] || user?.rol}
          </span>
        </span>
        <button onClick={handleLogout} className="btn btn-secondary btn-sm">Salir</button>
      </div>
    </nav>
  );
}
