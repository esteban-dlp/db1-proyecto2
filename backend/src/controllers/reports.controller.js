const svc = require('../services/reports.service');

function makeHandler(fn) {
  return async (req, res, next) => {
    try { res.json(await fn()); } catch (e) { next(e); }
  };
}

async function exportSalesCsv(req, res, next) {
  try {
    const rows = await svc.salesSummaryView();
    if (!rows.length) return res.status(404).json({ error: 'Sin datos' });

    const headers = Object.keys(rows[0]).join(',');
    const lines   = rows.map(r =>
      Object.values(r).map(v => `"${String(v ?? '').replace(/"/g, '""')}"`).join(',')
    );
    const csv = [headers, ...lines].join('\n');

    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="resumen_ventas.csv"');
    res.send(csv);
  } catch (e) { next(e); }
}

module.exports = {
  salesWithCustomersEmployees: makeHandler(svc.salesWithCustomersEmployees),
  productsWithCategoryProvider: makeHandler(svc.productsWithCategoryProvider),
  fullSalesDetail:             makeHandler(svc.fullSalesDetail),
  productsAboveAvgPrice:       makeHandler(svc.productsAboveAvgPrice),
  customersWithSales:          makeHandler(svc.customersWithSales),
  productsSoldGrouped:         makeHandler(svc.productsSoldGrouped),
  topProductsCte:              makeHandler(svc.topProductsCte),
  salesSummaryView:            makeHandler(svc.salesSummaryView),
  exportSalesCsv,
};
