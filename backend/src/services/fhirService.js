// Helper functions to work with FHIR R4 Observation resources

class FHIRService {
  
    
    static calculateBMI(heightCm, weightKg) {
      const heightM = heightCm / 100;
      return (weightKg / (heightM * heightM)).toFixed(2);
    }
  
    
    static getBMICategory(bmi) {
      if (bmi < 18.5) return 'Underweight';
      if (bmi < 25) return 'Normal';
      if (bmi < 30) return 'Overweight';
      return 'Obese';
    }
  
    
    static getRiskLevel(bmi, systolic, diastolic) {
      if (bmi >= 30 || systolic >= 140 || diastolic >= 90) {
        return 'High'; 
      }
      if (bmi >= 25 || systolic >= 130 || diastolic >= 85) {
        return 'Medium'; 
      }
      return 'Normal'; 
    }
  
    
    static createObservation(patientId, height, weight, systolic, diastolic) {
      const bmi = this.calculateBMI(height, weight);
  
      return {
        resourceType: 'Observation',
        status: 'final',
        code: {
          coding: [{
            system: 'http://loinc.org',
            code: '85353-1',
            display: 'Vital signs, weight, height, head circumference, oxygen saturation and BMI panel'
          }]
        },
        subject: {
          reference: `Patient/${patientId}`
        },
        effectiveDateTime: new Date().toISOString(),
        component: [
          {
            code: {
              coding: [{
                system: 'http://loinc.org',
                code: '8302-2',
                display: 'Body height'
              }]
            },
            valueQuantity: {
              value: parseFloat(height),
              unit: 'cm',
              system: 'http://unitsofmeasure.org',
              code: 'cm'
            }
          },
          {
            code: {
              coding: [{
                system: 'http://loinc.org',
                code: '29463-7',
                display: 'Body weight'
              }]
            },
            valueQuantity: {
              value: parseFloat(weight),
              unit: 'kg',
              system: 'http://unitsofmeasure.org',
              code: 'kg'
            }
          },
          {
            code: {
              coding: [{
                system: 'http://loinc.org',
                code: '39156-5',
                display: 'Body mass index (BMI)'
              }]
            },
            valueQuantity: {
              value: parseFloat(bmi),
              unit: 'kg/m2',
              system: 'http://unitsofmeasure.org',
              code: 'kg/m2'
            }
          },
          {
            code: {
              coding: [{
                system: 'http://loinc.org',
                code: '8480-6',
                display: 'Systolic blood pressure'
              }]
            },
            valueQuantity: {
              value: parseFloat(systolic),
              unit: 'mmHg',
              system: 'http://unitsofmeasure.org',
              code: 'mm[Hg]'
            }
          },
          {
            code: {
              coding: [{
                system: 'http://loinc.org',
                code: '8462-4',
                display: 'Diastolic blood pressure'
              }]
            },
            valueQuantity: {
              value: parseFloat(diastolic),
              unit: 'mmHg',
              system: 'http://unitsofmeasure.org',
              code: 'mm[Hg]'
            }
          }
        ]
      };
    }
  
    
    static extractSummary(observation) {
      const components = observation.component || [];
      
      const getComponentValue = (loincCode) => {
        const comp = components.find(c => 
          c.code?.coding?.[0]?.code === loincCode
        );
        return comp?.valueQuantity?.value || null;
      };
  
      const height = getComponentValue('8302-2');
      const weight = getComponentValue('29463-7');
      const bmi = getComponentValue('39156-5');
      const systolic = getComponentValue('8480-6');
      const diastolic = getComponentValue('8462-4');
  
      const patientId = observation.subject?.reference?.split('/')[1] || 'Unknown';
      const category = this.getBMICategory(bmi);
      const riskLevel = this.getRiskLevel(bmi, systolic, diastolic);
  
      return {
        id: observation.id,
        patientId,
        height,
        weight,
        bmi,
        bloodPressure: `${systolic}/${diastolic}`,
        systolic,
        diastolic,
        category,
        riskLevel,
        lastUpdated: observation.meta?.lastUpdated
      };
    }
  }
  
  module.exports = FHIRService;