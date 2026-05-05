import { useNavigate } from 'react-router-dom';
import { useAuth } from '../App.jsx';

const cards = [
  { to: '/products',  icon: '📦', title: 'Productos',       desc: 'CRUD de inventario' },
  { to: '/customers', icon: '👥', title: 'Clientes',        desc: 'CRUD de clientes' },
  { to: '/sales',     icon: '🛒', title: 'Registrar Venta', desc: 'Nueva venta con transacción' },
  { to: '/reports',   icon: '📊', title: 'Reportes SQL',    desc: '8 reportes + exportar CSV' },
];

export default function Dashboard() {
  const { user }   = useAuth();
  const navigate   = useNavigate();

  return (
    <div className="page">
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 26, fontWeight: 700 }}>
          Bienvenido, {user?.username}
        </h1>
        <p className="text-muted">Sistema de Inventario y Ventas — Ferretería La Confianza</p>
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
    </div>
  );
}
