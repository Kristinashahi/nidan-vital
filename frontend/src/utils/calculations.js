// Calculate BMI
export const calculateBMI = (height, weight) => {
    if (!height || !weight || height <= 0 || weight <= 0) return null;
    const heightInMeters = height / 100;
    const bmi = weight / (heightInMeters * heightInMeters);
    return bmi.toFixed(2);
  };
  
  // Get BMI Category
  export const getBMICategory = (bmi) => {
    if (!bmi) return null;
    const bmiValue = parseFloat(bmi);
    
    if (bmiValue < 18.5) return 'Underweight';
    if (bmiValue < 25) return 'Normal';
    if (bmiValue < 30) return 'Overweight';
    return 'Obese';
  };
  
  // Get risk level based on BMI and BP
  export const getRiskLevel = (bmi, systolic, diastolic) => {
    const bmiValue = parseFloat(bmi);
    const systolicValue = parseFloat(systolic);
    const diastolicValue = parseFloat(diastolic);
  
    if (bmiValue >= 30 || systolicValue >= 140 || diastolicValue >= 90) {
      return 'High';
    }
    if (bmiValue >= 25 || systolicValue >= 130 || diastolicValue >= 85) {
      return 'Medium';
    }
    return 'Normal';
  };
  
  // Get badge class based on category
  export const getBadgeClass = (category) => {
    const categoryLower = category?.toLowerCase();
    
    if (categoryLower === 'obese' || categoryLower === 'high') return 'badge-obese';
    if (categoryLower === 'overweight' || categoryLower === 'medium') return 'badge-overweight';
    return 'badge-normal';
  };
  
  // Validate blood pressure
  export const isHighBloodPressure = (systolic, diastolic) => {
    return systolic >= 140 || diastolic >= 90;
  };
  
  // Validate if obese
  export const isObese = (bmi) => {
    return parseFloat(bmi) >= 30;
  };