const app = require('./app');
const seedData = require('./utils/seedData');
require('dotenv').config();

const PORT = process.env.PORT || 8080;


if (process.env.NODE_ENV === 'development') {
    seedData();
  }
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/api/health`);
  console.log(`API Docs: http://localhost:${PORT}/api/fhir/observation`);
});