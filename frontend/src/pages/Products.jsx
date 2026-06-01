import { useState, useEffect } from 'react';
import { useAuth } from '../App.jsx';
import * as productSvc  from '../services/products.service.js';
import * as categorySvc from '../services/categories.service.js';
import Alert  from '../components/Alert.jsx';
import Modal  from '../components/Modal.jsx';

const EMPTY = { nombre:'', descripcion:'', precio_venta:'', stock_actual:'', stock_minimo:'', id_categoria:'' };

export default function Products() {
  const { user } = useAuth();
  const canWrite  = ['admin', 'gerente'].includes(user?.rol);
  const canDelete = user?.rol === 'admin';

  const [products,   setProducts]   = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading,    setLoading]    = useState(true);
  const [modal,      setModal]      = useState(null);
  const [selected,   setSelected]   = useState(null);
  const [form,       setForm]       = useState(EMPTY);
  const [alert,      setAlert]      = useState({ type:'', msg:'' });

  useEffect(() => { loadAll(); }, []);

  async function loadAll() {
    setLoading(true);
    try {
      const [p, c] = await Promise.all([productSvc.getAll(), categorySvc.getAll()]);
      setProducts(p.data);
      setCategories(c.data);
    } catch { showAlert('error', 'Error al cargar datos'); }
    finally { setLoading(false); }
  }

  function showAlert(type, msg) { setAlert({ type, msg }); setTimeout(() => setAlert({ type:'', msg:'' }), 5000); }

  function openCreate() { setForm(EMPTY); setModal('create'); }
  function openEdit(p)  { setSelected(p); setForm({ nombre: p.nombre, descripcion: p.descripcion||'', precio_venta: p.precio_venta, stock_actual: p.stock_actual, stock_minimo: p.stock_minimo, id_categoria: p.id_categoria }); setModal('edit'); }
  function openDelete(p){ setSelected(p); setModal('delete'); }
  function closeModal() { setModal(null); setSelected(null); }

  async function handleSave() {
    if (!form.nombre || !form.precio_venta || !form.id_categoria) return showAlert('error', 'Nombre, precio y categoría son requeridos');
    try {
      if (modal === 'create') {
        await productSvc.create(form);
        showAlert('success', 'Producto creado exitosamente');
      } else {
        await productSvc.update(selected.id_producto, form);
        showAlert('success', 'Producto actualizado');
      }
      closeModal();
      loadAll();
    } catch (e) { showAlert('error', e.response?.data?.error || 'Error al guardar'); }
  }

  async function handleDelete() {
    try {
      await productSvc.remove(selected.id_producto);
      showAlert('success', 'Producto eliminado');
      closeModal();
      loadAll();
    } catch (e) { showAlert('error', e.response?.data?.error || 'Error al eliminar'); }
  }

  const f = (k, v) => setForm(p => ({ ...p, [k]: v }));

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">📦 Productos</h1>
        {canWrite && <button className="btn btn-primary" onClick={openCreate}>+ Nuevo Producto</button>}
      </div>

      <Alert type={alert.type} message={alert.msg} onClose={() => setAlert({type:'',msg:''})} />

      <div className="card">
        {loading ? <p className="text-muted text-center" style={{padding:32}}>Cargando...</p> : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>ID</th><th>Nombre</th><th>Categoría</th>
                  <th>Precio</th><th>Stock Actual</th><th>Stock Mínimo</th><th>Estado</th>
                  {canWrite && <th>Acciones</th>}
                </tr>
              </thead>
              <tbody>
                {products.map(p => (
                  <tr key={p.id_producto}>
                    <td>{p.id_producto}</td>
                    <td><strong>{p.nombre}</strong><br /><small className="text-muted">{p.descripcion}</small></td>
                    <td>{p.categoria}</td>
                    <td>Q {parseFloat(p.precio_venta).toFixed(2)}</td>
                    <td>{p.stock_actual}</td>
                    <td>{p.stock_minimo}</td>
                    <td>
                      <span className={`badge ${p.stock_actual <= p.stock_minimo ? 'badge-low' : 'badge-ok'}`}>
                        {p.stock_actual <= p.stock_minimo ? 'Stock bajo' : 'OK'}
                      </span>
                    </td>
                    {canWrite && (
                      <td>
                        <div className="flex gap-2">
                          <button className="btn btn-secondary btn-sm" onClick={() => openEdit(p)}>✏️ Editar</button>
                          {canDelete && <button className="btn btn-danger btn-sm" onClick={() => openDelete(p)}>🗑️</button>}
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

      {(modal === 'create' || modal === 'edit') && (
        <Modal title={modal === 'create' ? 'Nuevo Producto' : 'Editar Producto'} onClose={closeModal}
          footer={<>
            <button className="btn btn-secondary" onClick={closeModal}>Cancelar</button>
            <button className="btn btn-primary" onClick={handleSave}>Guardar</button>
          </>}>
          <div className="form-group"><label className="form-label">Nombre *</label>
            <input className="form-control" value={form.nombre} onChange={e=>f('nombre',e.target.value)} /></div>
          <div className="form-group"><label className="form-label">Descripción</label>
            <input className="form-control" value={form.descripcion} onChange={e=>f('descripcion',e.target.value)} /></div>
          <div className="form-row">
            <div className="form-group"><label className="form-label">Precio Venta (Q) *</label>
              <input className="form-control" type="number" step="0.01" min="0" value={form.precio_venta} onChange={e=>f('precio_venta',e.target.value)} /></div>
            <div className="form-group"><label className="form-label">Categoría *</label>
              <select className="form-control" value={form.id_categoria} onChange={e=>f('id_categoria',e.target.value)}>
                <option value="">-- Seleccionar --</option>
                {categories.map(c=><option key={c.id_categoria} value={c.id_categoria}>{c.nombre}</option>)}
              </select></div>
          </div>
          <div className="form-row">
            <div className="form-group"><label className="form-label">Stock Actual</label>
              <input className="form-control" type="number" min="0" value={form.stock_actual} onChange={e=>f('stock_actual',e.target.value)} /></div>
            <div className="form-group"><label className="form-label">Stock Mínimo</label>
              <input className="form-control" type="number" min="0" value={form.stock_minimo} onChange={e=>f('stock_minimo',e.target.value)} /></div>
          </div>
        </Modal>
      )}

      {modal === 'delete' && (
        <Modal title="Confirmar Eliminación" onClose={closeModal}
          footer={<>
            <button className="btn btn-secondary" onClick={closeModal}>Cancelar</button>
            <button className="btn btn-danger" onClick={handleDelete}>Eliminar</button>
          </>}>
          <p>¿Eliminar el producto <strong>{selected?.nombre}</strong>?</p>
          <p className="text-muted" style={{fontSize:13}}>Si el producto tiene ventas registradas, no podrá eliminarse.</p>
        </Modal>
      )}
    </div>
  );
}
