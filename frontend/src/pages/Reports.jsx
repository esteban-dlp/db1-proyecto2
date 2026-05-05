import { useState } from 'react';
import * as rSvc from '../services/reports.service.js';
import Alert from '../components/Alert.jsx';

const REPORTS = [
  { key:'r1', label:'1. JOIN — Ventas con Cliente y Empleado',     fn: rSvc.salesWithCustomersEmployees },
  { key:'r2', label:'2. JOIN — Productos con Categoría y Proveedor',fn: rSvc.productsWithCategoryProvider },
  { key:'r3', label:'3. JOIN — Detalle Completo de Ventas',          fn: rSvc.fullSalesDetail },
  { key:'r4', label:'4. Subquery — Productos sobre Precio Promedio', fn: rSvc.productsAboveAvgPrice },
  { key:'r5', label:'5. EXISTS — Clientes con Compras',              fn: rSvc.customersWithSales },
  { key:'r6', label:'6. GROUP BY/HAVING — Productos más Vendidos',   fn: rSvc.productsSoldGrouped },
  { key:'r7', label:'7. CTE — Ranking de Productos',                 fn: rSvc.topProductsCte },
  { key:'r8', label:'8. VIEW — Resumen de Ventas',                   fn: rSvc.salesSummaryView },
];

function DataTable({ rows }) {
  if (!rows.length) return <p className="text-muted text-center" style={{padding:16}}>Sin resultados.</p>;
  const cols = Object.keys(rows[0]);
  return (
    <div className="table-wrap">
      <table>
        <thead><tr>{cols.map(c=><th key={c}>{c}</th>)}</tr></thead>
        <tbody>
          {rows.map((r,i)=>(
            <tr key={i}>{cols.map(c=><td key={c}>{r[c] ?? '—'}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function Reports() {
  const [active, setActive]   = useState(null);
  const [data,   setData]     = useState([]);
  const [loading,setLoading]  = useState(false);
  const [alert,  setAlert]    = useState({ type:'', msg:'' });

  function showAlert(type, msg) { setAlert({type,msg}); setTimeout(()=>setAlert({type:'',msg:''}),4000); }

  async function runReport(rep) {
    setActive(rep.key);
    setData([]);
    setLoading(true);
    try {
      const { data } = await rep.fn();
      setData(data);
    } catch (e) { showAlert('error', e.response?.data?.error || 'Error al ejecutar reporte'); }
    finally { setLoading(false); }
  }

  function handleExport() {
    const token = localStorage.getItem('token');
    const url   = rSvc.exportCsvUrl();
    // Create a temporary anchor with auth header via fetch-blob approach
    fetch(url, { headers: { Authorization: `Bearer ${token}` } })
      .then(r => r.blob())
      .then(blob => {
        const a   = document.createElement('a');
        a.href    = URL.createObjectURL(blob);
        a.download = 'resumen_ventas.csv';
        a.click();
        URL.revokeObjectURL(a.href);
      })
      .catch(() => showAlert('error', 'Error al exportar CSV'));
  }

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">📊 Reportes SQL</h1>
        <button className="btn btn-success" onClick={handleExport}>⬇ Exportar CSV (Vista Ventas)</button>
      </div>

      <Alert type={alert.type} message={alert.msg} onClose={()=>setAlert({type:'',msg:''})} />

      <div style={{ display:'grid', gridTemplateColumns:'280px 1fr', gap:20 }}>
        {/* Sidebar */}
        <div className="card" style={{height:'fit-content'}}>
          {REPORTS.map(rep=>(
            <button key={rep.key} onClick={()=>runReport(rep)}
              style={{
                display:'block', width:'100%', textAlign:'left', padding:'10px 12px',
                marginBottom:4, border:'none', borderRadius:6, cursor:'pointer', fontSize:13,
                background: active===rep.key ? 'var(--primary)' : 'transparent',
                color:      active===rep.key ? '#fff' : 'var(--text)',
                fontWeight: active===rep.key ? 600 : 400,
              }}>
              {rep.label}
            </button>
          ))}
        </div>

        {/* Results */}
        <div className="card">
          {!active && (
            <div className="text-center text-muted" style={{padding:40}}>
              <div style={{fontSize:48,marginBottom:12}}>📋</div>
              <p>Selecciona un reporte del panel izquierdo para ejecutarlo.</p>
            </div>
          )}
          {active && loading && <p className="text-muted text-center" style={{padding:40}}>Ejecutando consulta SQL...</p>}
          {active && !loading && (
            <>
              <div style={{marginBottom:12,color:'var(--muted)',fontSize:12}}>
                {data.length} registro(s) encontrado(s)
              </div>
              <DataTable rows={data} />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
