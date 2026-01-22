const observationStore = require ('../models/observationStore');
const FHIRService = require ('../services/fhirService');

//cretae new observation

const createObservation = (req, res) => {
    try{

        const {patientId, height, weight, systolic, diastolic} = req.body;

        // Validation
    if (!patientId || !height || !weight || !systolic || !diastolic) {
        return res.status(400).json({
          error: 'Missing required fields',
          required: ['patientId', 'height', 'weight', 'systolic', 'diastolic']
        });
    }

    // Create FHIR R4 Observation resource
    const observation = FHIRService.createObservation(
        patientId,
        height,
        weight,
        systolic,
        diastolic
      );
      // Save to store
    const savedObservation = observationStore.create(observation);

     // Return the full FHIR resource
     res.status(201).json(savedObservation);
    }
    catch(error){
        console.error('Error creating observation:', error);
        res.status(500).json({ error: 'Internal server error' });

    }
};


const getObservations = (req, res) => {
    try {
      const { patientId, category, search } = req.query;
  
      let observations = observationStore.findAll();
  
      // Filter by patient ID
      if (patientId) {
        observations = observationStore.searchByPatient(patientId);
      }
  
      // Filter by search term (searches patient ID)
      if (search) {
        observations = observations.filter(obs =>
          obs.subject?.reference?.toLowerCase().includes(search.toLowerCase())
        );
      }
  
      // Filter by BMI category
      if (category && category !== 'all') {
        observations = observationStore.filterByCategory(category);
      }
  
     
      const summaries = observations.map(obs => FHIRService.extractSummary(obs));
  
      res.json({
        total: summaries.length,
        data: summaries,
        fullResources: observations // Include full FHIR resources too
      });
    } catch (error) {
      console.error('Error fetching observations:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  };
  
  
  const getObservationById = (req, res) => {
    try {
      const { id } = req.params;
      const observation = observationStore.findById(id);
  
      if (!observation) {
        return res.status(404).json({ error: 'Observation not found' });
      }
  
      const summary = FHIRService.extractSummary(observation);
  
      res.json({
        summary,
        fullResource: observation
      });
    } catch (error) {
      console.error('Error fetching observation:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  };
  
  module.exports = {
    createObservation,
    getObservations,
    getObservationById
  };