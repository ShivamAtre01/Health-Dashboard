const express = require('express');
const cors = require('cors');
const vaccineRoutes = require('./routes/vaccineRoutes');  // ✅ correct path

const app = express();

app.use(cors());
app.use(express.json());

// ✅ Register routes
app.use('/api', vaccineRoutes);

// ✅ Root test route
app.get('/', (req, res) => {
  res.send('✅ Health Dashboard API is running successfully! Use /api/vaccines or /api/summary');
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
