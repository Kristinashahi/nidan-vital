// In-memory storage for FHIR Observation resources
class ObservationStore {
    constructor() {
      this.observations = [];
      this.idCounter = 1;
    }
  
    // Add new observation
    create(observation) {
      observation.id = `obs-${this.idCounter++}`;
      observation.meta = {
        lastUpdated: new Date().toISOString()
      };
      this.observations.push(observation);
      return observation;
    }
  
    // Get all observations
    findAll() {
      return this.observations;
    }
  
    // Get observation by ID
    findById(id) {
      return this.observations.find(obs => obs.id === id);
    }
  
    // Search by patient ID
    searchByPatient(patientId) {
      return this.observations.filter(obs => 
        obs.subject?.reference?.includes(patientId)
      );
    }
  
    // Filter by BMI category
    filterByCategory(category) {
      return this.observations.filter(obs => {
        const bmiComponent = obs.component?.find(c => 
          c.code?.coding?.[0]?.code === '39156-5' // BMI LOINC code
        );
        
        if (!bmiComponent) return false;
        
        const bmi = bmiComponent.valueQuantity?.value;
        
        switch(category.toLowerCase()) {
          case 'normal':
            return bmi >= 18.5 && bmi < 25;
          case 'overweight':
            return bmi >= 25 && bmi < 30;
          case 'obese':
            return bmi >= 30;
          default:
            return true;
        }
      });
    }
  
    
    clear() {
      this.observations = [];
      this.idCounter = 1;
    }
  }
  
 
  const observationStore = new ObservationStore(); //singletone instance
  
  module.exports = observationStore;