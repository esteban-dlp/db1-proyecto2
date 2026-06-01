import { useNavigate } from 'react-router-dom';
import { useAuth } from '../App.jsx';

const ROLE_LABELS = {
  admin:      'Administrador',
  gerente:    'Gerente',
  cajero:     'Cajero',
  bodeguero:  'Bodeguero',
  reportes:   'Analista de Reportes',
};

const ALL_CARDS = [
  { to: '/products',  icon: '📦', title: 'Productos',       desc: 'CRUD de inventario',            roles: ['admin','gerente','cajero','bodeguero','reportes'] },
  { to: '/customers', icon: '👥', title: 'Clientes',        desc: 'Gestión de clientes',            roles: ['admin','gerente','cajero'] },
  { to: '/sales',     icon: '🛒', title: 'Registrar Venta', desc: 'Nueva venta con transacción',    roles: ['admin','gerente','cajero'] },
  { to: '/reports',   icon: '📊', title: 'Reportes SQL',    desc: '8 reportes + exportar CSV',      roles: ['admin','gerente','reportes'] },
];

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const cards = ALL_CARDS.filter(c => c.roles.includes(user?.rol));

  return (
    <div className="page">
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 26, fontWeight: 700 }}>
          Bienvenido, {user?.username}
        </h1>
        <p className="text-muted">
          Sistema de Inventario y Ventas — Ferretería La Confianza
          &nbsp;·&nbsp;
          <span style={{ background: '#dbeafe', color: '#1d4ed8', borderRadius: 4, padding: '2px 8px', fontSize: 13, fontWeight: 600 }}>
            {ROLE_LABELS[user?.rol] || user?.rol}
          </span>
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 20 }}>
        {cards.map(c => (
          <button key={c.to} onClick={() => navigate(c.to)}
            style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: 24, textAlign: 'left', cursor: 'pointer', transition: 'box-shadow .15s' }}
            onMouseEnter={e => e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,.12)'}
            onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}>
            <div style={{ fontSize: 36, marginBottom: 12 }}>{c.icon}</div>
            <div style={{ fontWeight: 600, fontSize: 16 }}>{c.title}</div>
            <div style={{ color: 'var(--muted)', fontSize: 13, marginTop: 4 }}>{c.desc}</div>
          </button>
        ))}
      </div>

      {cards.length === 0 && (
        <p className="text-muted" style={{ marginTop: 40, textAlign: 'center' }}>
          No tienes módulos disponibles para tu rol. Contacta al administrador.
        </p>
      )}
    </div>
  );
}
