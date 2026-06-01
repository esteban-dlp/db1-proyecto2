import { useState, useEffect } from 'react';
import { useAuth } from '../App.jsx';
import * as svc from '../services/customers.service.js';
import Alert from '../components/Alert.jsx';
import Modal from '../components/Modal.jsx';

const EMPTY = { nombres:'', apellidos:'', telefono:'', correo:'', nit:'CF' };

export default function Customers() {
  const { user } = useAuth();
  const canWrite = ['admin', 'gerente'].includes(user?.rol);

  const [customers, setCustomers] = useState([]);
  const [loading,   setLoading]   = useState(true);
  const [modal,     setModal]     = useState(null);
  const [selected,  setSelected]  = useState(null);
  const [form,      setForm]      = useState(EMPTY);
  const [alert,     setAlert]     = useState({ type:'', msg:'' });

  useEffect(() => { load(); }, []);

  async function load() {
    setLoading(true);
    try { setCustomers((await svc.getAll()).data); }
    catch { showAlert('error', 'Error al cargar clientes'); }
    finally { setLoading(false); }
  }

  function showAlert(type, msg) { setAlert({ type, msg }); setTimeout(() => setAlert({type:'',msg:''}), 5000); }
  function openCreate() { setForm(EMPTY); setModal('create'); }
  function openEdit(c)  { setSelected(c); setForm({ nombres:c.nombres, apellidos:c.apellidos, telefono:c.telefono||'', correo:c.correo||'', nit:c.nit||'CF' }); setModal('edit'); }
  function openDelete(c){ setSelected(c); setModal('delete'); }
  function closeModal() { setModal(null); setSelected(null); }
  const f = (k,v) => setForm(p=>({...p,[k]:v}));

  async function handleSave() {
    if (!form.nombres || !form.apellidos) return showAlert('error', 'Nombres y apellidos son requeridos');
    try {
      if (modal === 'create') { await svc.create(form); showAlert('success','Cliente creado'); }
      else                    { await svc.update(selected.id_cliente, form); showAlert('success','Cliente actualizado'); }
      closeModal(); load();
    } catch (e) { showAlert('error', e.response?.data?.error || 'Error al guardar'); }
  }

  async function handleDelete() {
    try { await svc.remove(selected.id_cliente); showAlert('success','Cliente eliminado'); closeModal(); load(); }
    catch (e) { showAlert('error', e.response?.data?.error || 'Error al eliminar'); }
  }

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">👥 Clientes</h1>
        {canWrite && <button className="btn btn-primary" onClick={openCreate}>+ Nuevo Cliente</button>}
      </div>

      <Alert type={alert.type} message={alert.msg} onClose={()=>setAlert({type:'',msg:''})} />

      <div className="card">
        {loading ? <p className="text-muted text-center" style={{padding:32}}>Cargando...</p> : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>ID</th><th>Nombre</th><th>Teléfono</th><th>Correo</th><th>NIT</th>
                  {canWrite && <th>Acciones</th>}
                </tr>
              </thead>
              <tbody>
                {customers.map(c=>(
                  <tr key={c.id_cliente}>
                    <td>{c.id_cliente}</td>
                    <td><strong>{c.nombres} {c.apellidos}</strong></td>
                    <td>{c.telefono||'—'}</td>
                    <td>{c.correo||'—'}</td>
                    <td>{c.nit}</td>
                    {canWrite && (
                      <td>
                        <div className="flex gap-2">
                          <button className="btn btn-secondary btn-sm" onClick={()=>openEdit(c)}>✏️ Editar</button>
                          <button className="btn btn-danger btn-sm"    onClick={()=>openDelete(c)}>🗑️</button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {(modal==='create'||modal==='edit') && (
        <Modal title={modal==='create'?'Nuevo Cliente':'Editar Cliente'} onClose={closeModal}
          footer={<><button className="btn btn-secondary" onClick={closeModal}>Cancelar</button><button className="btn btn-primary" onClick={handleSave}>Guardar</button></>}>
          <div className="form-row">
            <div className="form-group"><label className="form-label">Nombres *</label>
              <input className="form-control" value={form.nombres} onChange={e=>f('nombres',e.target.value)} /></div>
            <div className="form-group"><label className="form-label">Apellidos *</label>
              <input className="form-control" value={form.apellidos} onChange={e=>f('apellidos',e.target.value)} /></div>
          </div>
          <div className="form-row">
            <div className="form-group"><label className="form-label">Teléfono</label>
              <input className="form-control" value={form.telefono} onChange={e=>f('telefono',e.target.value)} /></div>
            <div className="form-group"><label className="form-label">NIT</label>
              <input className="form-control" value={form.nit} onChange={e=>f('nit',e.target.value)} /></div>
          </div>
          <div className="form-group"><label className="form-label">Correo</label>
            <input className="form-control" type="email" value={form.correo} onChange={e=>f('correo',e.target.value)} /></div>
        </Modal>
      )}

      {modal==='delete' && (
        <Modal title="Confirmar Eliminación" onClose={closeModal}
          footer={<><button className="btn btn-secondary" onClick={closeModal}>Cancelar</button><button className="btn btn-danger" onClick={handleDelete}>Eliminar</button></>}>
          <p>¿Eliminar a <strong>{selected?.nombres} {selected?.apellidos}</strong>? Esta acción no se puede deshacer.</p>
        </Modal>
      )}
    </div>
  );
}
