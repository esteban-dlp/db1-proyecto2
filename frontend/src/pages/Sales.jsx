import { useState, useEffect } from 'react';
import * as customerSvc  from '../services/customers.service.js';
import * as employeeSvc  from '../services/employees.service.js';
import * as productSvc   from '../services/products.service.js';
import * as salesSvc     from '../services/sales.service.js';
import Alert from '../components/Alert.jsx';

export default function Sales() {
  const [customers, setCustomers] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [products,  setProducts]  = useState([]);
  const [form,      setForm]      = useState({ id_cliente:'', id_empleado:'', metodo_pago:'Efectivo' });
  const [items,     setItems]     = useState([]);
  const [addProd,   setAddProd]   = useState({ id_producto:'', cantidad:1 });
  const [alert,     setAlert]     = useState({ type:'', msg:'' });
  const [loading,   setLoading]   = useState(false);
  const [recent,    setRecent]    = useState([]);

  useEffect(() => { loadData(); }, []);

  async function loadData() {
    try {
      const [c, e, p, r] = await Promise.all([
        customerSvc.getAll(), employeeSvc.getAll(), productSvc.getAll(), salesSvc.getRecent()
      ]);
      setCustomers(c.data); setEmployees(e.data); setProducts(p.data); setRecent(r.data);
    } catch { showAlert('error', 'Error al cargar datos'); }
  }

  function showAlert(type, msg) { setAlert({ type, msg }); setTimeout(()=>setAlert({type:'',msg:''}), 5000); }

  function addItem() {
    if (!addProd.id_producto || addProd.cantidad < 1) return showAlert('error','Selecciona producto y cantidad válida');
    const prod = products.find(p => p.id_producto == addProd.id_producto);
    if (!prod) return;
    if (addProd.cantidad > prod.stock_actual) return showAlert('error', `Stock insuficiente. Disponible: ${prod.stock_actual}`);
    const already = items.find(i => i.id_producto == addProd.id_producto);
    if (already) return showAlert('error','Producto ya agregado. Edita la cantidad.');
    const precio_unitario = parseFloat(prod.precio_venta);
    const cantidad        = parseInt(addProd.cantidad);
    setItems(prev => [...prev, {
      id_producto:    prod.id_producto,
      nombre:         prod.nombre,
      cantidad,
      precio_unitario,
      subtotal:       parseFloat((precio_unitario * cantidad).toFixed(2)),
    }]);
    setAddProd({ id_producto:'', cantidad:1 });
  }

  function removeItem(id) { setItems(prev => prev.filter(i => i.id_producto !== id)); }

  function changeQty(id, qty) {
    setItems(prev => prev.map(i => {
      if (i.id_producto !== id) return i;
      const prod = products.find(p => p.id_producto === id);
      const cant = Math.min(Math.max(1, parseInt(qty)||1), prod?.stock_actual || 9999);
      return { ...i, cantidad: cant, subtotal: parseFloat((i.precio_unitario * cant).toFixed(2)) };
    }));
  }

  const total = items.reduce((s, i) => s + i.subtotal, 0).toFixed(2);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.id_cliente || !form.id_empleado) return showAlert('error','Selecciona cliente y empleado');
    if (items.length === 0) return showAlert('error','Agrega al menos un producto');
    setLoading(true);
    try {
      await salesSvc.createSale({
        id_cliente:  parseInt(form.id_cliente),
        id_empleado: parseInt(form.id_empleado),
        metodo_pago: form.metodo_pago,
        items: items.map(i => ({ id_producto: i.id_producto, cantidad: i.cantidad })),
      });
      showAlert('success', `Venta registrada por Q ${total}`);
      setForm({ id_cliente:'', id_empleado:'', metodo_pago:'Efectivo' });
      setItems([]);
      loadData();
    } catch (err) {
      showAlert('error', err.response?.data?.error || 'Error al registrar venta');
    } finally { setLoading(false); }
  }

  return (
    <div className="page">
      <h1 className="page-title" style={{marginBottom:20}}>🛒 Registrar Venta</h1>
      <Alert type={alert.type} message={alert.msg} onClose={()=>setAlert({type:'',msg:''})} />

      <div style={{ display:'grid', gridTemplateColumns:'1fr 380px', gap:20 }}>
        {/* Formulario */}
        <div>
          <div className="card" style={{marginBottom:16}}>
            <h2 style={{fontWeight:600,marginBottom:16}}>Datos de la Venta</h2>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Cliente *</label>
                <select className="form-control" value={form.id_cliente} onChange={e=>setForm(f=>({...f,id_cliente:e.target.value}))}>
                  <option value="">-- Seleccionar --</option>
                  {customers.map(c=><option key={c.id_cliente} value={c.id_cliente}>{c.nombres} {c.apellidos}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Empleado *</label>
                <select className="form-control" value={form.id_empleado} onChange={e=>setForm(f=>({...f,id_empleado:e.target.value}))}>
                  <option value="">-- Seleccionar --</option>
                  {employees.map(e=><option key={e.id_empleado} value={e.id_empleado}>{e.nombres} {e.apellidos} — {e.puesto}</option>)}
                </select>
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Método de Pago</label>
              <select className="form-control" value={form.metodo_pago} onChange={e=>setForm(f=>({...f,metodo_pago:e.target.value}))}>
                <option>Efectivo</option>
                <option>Tarjeta</option>
                <option>Transferencia</option>
              </select>
            </div>
          </div>

          <div className="card">
            <h2 style={{fontWeight:600,marginBottom:16}}>Agregar Producto</h2>
            <div style={{display:'flex',gap:8,alignItems:'flex-end',flexWrap:'wrap'}}>
              <div className="form-group" style={{flex:1,minWidth:200,marginBottom:0}}>
                <label className="form-label">Producto</label>
                <select className="form-control" value={addProd.id_producto} onChange={e=>setAddProd(p=>({...p,id_producto:e.target.value}))}>
                  <option value="">-- Seleccionar --</option>
                  {products.map(p=><option key={p.id_producto} value={p.id_producto}>{p.nombre} (Stock: {p.stock_actual}) — Q{p.precio_venta}</option>)}
                </select>
              </div>
              <div className="form-group" style={{width:90,marginBottom:0}}>
                <label className="form-label">Cantidad</label>
                <input className="form-control" type="number" min="1" value={addProd.cantidad}
                  onChange={e=>setAddProd(p=>({...p,cantidad:e.target.value}))} />
              </div>
              <button className="btn btn-primary" onClick={addItem}>+ Agregar</button>
            </div>

            {items.length > 0 && (
              <div className="table-wrap" style={{marginTop:16}}>
                <table>
                  <thead><tr><th>Producto</th><th>Precio</th><th>Cantidad</th><th>Subtotal</th><th></th></tr></thead>
                  <tbody>
                    {items.map(i=>(
                      <tr key={i.id_producto}>
                        <td>{i.nombre}</td>
                        <td>Q {i.precio_unitario.toFixed(2)}</td>
                        <td>
                          <input type="number" min="1" value={i.cantidad}
                            onChange={e=>changeQty(i.id_producto, e.target.value)}
                            style={{width:60,padding:'4px 6px',border:'1px solid var(--border)',borderRadius:4}} />
                        </td>
                        <td><strong>Q {i.subtotal.toFixed(2)}</strong></td>
                        <td><button className="btn btn-danger btn-sm" onClick={()=>removeItem(i.id_producto)}>✕</button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* Resumen */}
        <div>
          <div className="card" style={{marginBottom:16}}>
            <h2 style={{fontWeight:600,marginBottom:16}}>Resumen</h2>
            <div style={{display:'flex',justifyContent:'space-between',marginBottom:8}}>
              <span className="text-muted">Productos:</span><span>{items.length}</span>
            </div>
            <div style={{display:'flex',justifyContent:'space-between',marginBottom:8}}>
              <span className="text-muted">Unidades:</span><span>{items.reduce((s,i)=>s+i.cantidad,0)}</span>
            </div>
            <hr style={{margin:'12px 0',borderColor:'var(--border)'}} />
            <div style={{display:'flex',justifyContent:'space-between',fontSize:20,fontWeight:700}}>
              <span>TOTAL:</span><span style={{color:'var(--primary)'}}>Q {total}</span>
            </div>
            <button className="btn btn-success" style={{width:'100%',marginTop:16,padding:'12px'}}
              onClick={handleSubmit} disabled={loading || items.length===0}>
              {loading ? 'Registrando...' : '✓ Registrar Venta'}
            </button>
          </div>

          <div className="card">
            <h3 style={{fontWeight:600,marginBottom:12,fontSize:14}}>Ventas Recientes</h3>
            {recent.slice(0,5).map(v=>(
              <div key={v.id_venta} style={{borderBottom:'1px solid var(--border)',paddingBottom:8,marginBottom:8}}>
                <div style={{fontSize:12,fontWeight:600}}>Venta #{v.id_venta} — Q {parseFloat(v.total).toFixed(2)}</div>
                <div style={{fontSize:11,color:'var(--muted)'}}>{v.cliente}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
