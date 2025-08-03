require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const uploadRoute = require('./upload');
const invoicesRoute = require('./invoices');

const app = express();
app.use(cors());
app.use(express.json());

// Serve static files (HTML, CSS) from frontend folder
app.use(express.static(path.join(__dirname, '../frontend')));

app.use('/upload', uploadRoute);
app.use('/invoices', invoicesRoute);

const PORT = 5000;
app.listen(PORT, () => console.log(`✅ Server running at http://localhost:${PORT}`));
