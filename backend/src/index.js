require('dotenv').config();
const express = require('express');
const cors    = require('cors');

const authRoutes      = require('./routes/auth.routes');
const productRoutes   = require('./routes/products.routes');
const customerRoutes  = require('./routes/customers.routes');
const employeeRoutes  = require('./routes/employees.routes');
const categoryRoutes  = require('./routes/categories.routes');
const salesRoutes     = require('./routes/sales.routes');
const reportsRoutes   = require('./routes/reports.routes');
const errorMiddleware = require('./middleware/error.middleware');

const app  = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.use('/api/auth',      authRoutes);
app.use('/api/products',  productRoutes);
app.use('/api/customers', customerRoutes);
app.use('/api/employees', employeeRoutes);
app.use('/api/categories',categoryRoutes);
app.use('/api/sales',     salesRoutes);
app.use('/api/reports',   reportsRoutes);

app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));

app.use(errorMiddleware);

app.listen(PORT, () => {
  console.log(`Backend corriendo en http://localhost:${PORT}`);
});
