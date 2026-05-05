import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../App.jsx';
import * as authSvc from '../services/auth.service.js';
import Alert from '../components/Alert.jsx';

export default function Login() {
  const { doLogin } = useAuth();
  const navigate    = useNavigate();
  const [form,  setForm]  = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { data } = await authSvc.login(form.username, form.password);
      doLogin(data.token, data.user);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.error || 'Error al iniciar sesión');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg)' }}>
      <div className="card" style={{ width: '100%', maxWidth: 400 }}>
        <div className="text-center mb-1" style={{ marginBottom: 24 }}>
          <div style={{ fontSize: 48 }}>🔧</div>
          <h1 style={{ fontSize: 22, fontWeight: 700, marginTop: 8 }}>Ferretería La Confianza</h1>
          <p className="text-muted" style={{ marginTop: 4 }}>Sistema de Inventario y Ventas</p>
        </div>

        <Alert type="error" message={error} onClose={() => setError('')} />

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Usuario</label>
            <input className="form-control" value={form.username}
              onChange={e => setForm(f => ({ ...f, username: e.target.value }))}
              placeholder="admin" autoFocus required />
          </div>
          <div className="form-group">
            <label className="form-label">Contraseña</label>
            <input className="form-control" type="password" value={form.password}
              onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
              placeholder="••••••••" required />
          </div>
          <button className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
            {loading ? 'Ingresando...' : 'Iniciar Sesión'}
          </button>
        </form>

        <p className="text-muted text-center mt-2" style={{ fontSize: 12, marginTop: 16 }}>
          Demo: admin / admin123 &nbsp;|&nbsp; cajero1 / cajero123
        </p>
      </div>
    </div>
  );
}
