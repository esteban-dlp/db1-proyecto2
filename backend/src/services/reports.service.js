const pool = require('../db/pool');
const SQL  = require('../sql/reports.sql');

async function salesWithCustomersEmployees() {
  return (await pool.query(SQL.salesWithCustomersEmployees)).rows;
}

async function productsWithCategoryProvider() {
  return (await pool.query(SQL.productsWithCategoryProvider)).rows;
}

async function fullSalesDetail() {
  return (await pool.query(SQL.fullSalesDetail)).rows;
}

async function productsAboveAvgPrice() {
  return (await pool.query(SQL.productsAboveAvgPrice)).rows;
}

async function customersWithSales() {
  return (await pool.query(SQL.customersWithSales)).rows;
}

async function productsSoldGrouped() {
  return (await pool.query(SQL.productsSoldGrouped)).rows;
}

async function topProductsCte() {
  return (await pool.query(SQL.topProductsCte)).rows;
}

async function salesSummaryView() {
  return (await pool.query(SQL.salesSummaryView)).rows;
}

module.exports = {
  salesWithCustomersEmployees,
  productsWithCategoryProvider,
  fullSalesDetail,
  productsAboveAvgPrice,
  customersWithSales,
  productsSoldGrouped,
  topProductsCte,
  salesSummaryView,
};
