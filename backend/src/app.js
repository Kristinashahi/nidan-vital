const express = require ("express");

const cors =require("cors");
const observationRoutes = require('./routes/observationRoutes');


const app = express();

//middleware
app.use(cors());
app.use(express.json());


//test route

app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'Server is running', 
        timestamp: new Date(),
        endpoints: {
          health: 'GET /api/health',
          createObservation: 'POST /api/fhir/observation',
          getObservations: 'GET /api/fhir/observation',
          getObservationById: 'GET /api/fhir/observation/:id'
        }
      });
  });

  // FHIR API routes
app.use('/api/fhir', observationRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});


  module.exports = app;