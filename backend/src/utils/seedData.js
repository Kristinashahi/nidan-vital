const observationStore = require('../models/observationStore');
const FHIRService = require('../services/fhirService');

const seedData = () => {
  console.log('Seeding initial data...');

  // Clear existing data
  observationStore.clear();

  // Seed patients with different conditions
  const patients = [
    { id: 'P001', height: 170, weight: 65, systolic: 120, diastolic: 80 },  // Normal
    { id: 'P002', height: 165, weight: 95, systolic: 145, diastolic: 92 },  // Obese + Hypertension
    { id: 'P003', height: 175, weight: 82, systolic: 130, diastolic: 85 },  // Overweight
    { id: 'P004', height: 180, weight: 70, systolic: 118, diastolic: 78 },  // Normal
    { id: 'P005', height: 160, weight: 80, systolic: 138, diastolic: 88 },  // Obese
  ];

  patients.forEach(patient => {
    const observation = FHIRService.createObservation(
      patient.id,
      patient.height,
      patient.weight,
      patient.systolic,
      patient.diastolic
    );
    observationStore.create(observation);
  });

  console.log(`Seeded ${patients.length} patient records`);
};

module.exports = seedData;