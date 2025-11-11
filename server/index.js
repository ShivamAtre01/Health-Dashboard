const express = require('express');
const cors = require('cors');
const app = express();
const vaccineRoutes = require('./routes/vaccineRoutes');


app.use(cors());
app.use(express.json());
app.use('/api', vaccineRoutes);


const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Server listening on ${PORT}`));