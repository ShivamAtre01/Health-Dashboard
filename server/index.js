const express = require('express');
const cors = require('cors');
const vaccineRoutes = require('./routes/vaccineRoutes');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api', vaccineRoutes);

// ✅ Add a root test route
app.get('/', (req, res) => {
  res.send('✅ Health Dashboard API is running successfully!');
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
