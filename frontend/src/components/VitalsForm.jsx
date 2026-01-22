import React, { useState, useEffect } from 'react';
import { calculateBMI, getBMICategory, getRiskLevel, isHighBloodPressure, isObese } from '../utils/calculations';

const VitalsForm = ({ onSubmit, loading }) => {
  const [formData, setFormData] = useState({
    patientId: '',
    height: '',
    weight: '',
    systolic: '',
    diastolic: '',
  });

  const [calculatedData, setCalculatedData] = useState({
    bmi: null,
    category: null,
    riskLevel: null,
  });

  // Real-time BMI calculation whenever height or weight changes
  useEffect(() => {
    const bmi = calculateBMI(formData.height, formData.weight);
    const category = getBMICategory(bmi);
    const riskLevel = getRiskLevel(bmi, formData.systolic, formData.diastolic);

    setCalculatedData({
      bmi,
      category,
      riskLevel,
    });
  }, [formData.height, formData.weight, formData.systolic, formData.diastolic]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.patientId || !formData.height || !formData.weight || !formData.systolic || !formData.diastolic) {
      alert('Please fill in all fields');
      return;
    }

    onSubmit(formData);
    
    // Reset form
    setFormData({
      patientId: '',
      height: '',
      weight: '',
      systolic: '',
      diastolic: '',
    });
  };

  // Check if there are any alerts
  const hasHighBP = isHighBloodPressure(formData.systolic, formData.diastolic);
  const hasObesity = isObese(calculatedData.bmi);
  const showRedAlert = hasHighBP || hasObesity;

  return (
    <div style={formContainerStyle}>
      <h2 style={{ marginBottom: '20px', color: '#1f2937' }}>Add Patient Vitals</h2>
      
      <form onSubmit={handleSubmit}>
        {/* Patient ID */}
        <div style={formGroupStyle}>
          <label style={labelStyle}>Patient ID *</label>
          <input
            type="text"
            name="patientId"
            value={formData.patientId}
            onChange={handleChange}
            placeholder="e.g., P001"
            style={inputStyle}
            required
          />
        </div>

        {/* Height and Weight in same row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <div style={formGroupStyle}>
            <label style={labelStyle}>Height (cm) *</label>
            <input
              type="number"
              name="height"
              value={formData.height}
              onChange={handleChange}
              placeholder="e.g., 170"
              style={inputStyle}
              min="0"
              step="0.1"
              required
            />
          </div>

          <div style={formGroupStyle}>
            <label style={labelStyle}>Weight (kg) *</label>
            <input
              type="number"
              name="weight"
              value={formData.weight}
              onChange={handleChange}
              placeholder="e.g., 70"
              style={inputStyle}
              min="0"
              step="0.1"
              required
            />
          </div>
        </div>

        {/* Real-time BMI Display */}
        {calculatedData.bmi && (
          <div style={{
            padding: '12px',
            backgroundColor: hasObesity ? '#fee2e2' : '#f0fdf4',
            borderLeft: `4px solid ${hasObesity ? '#ef4444' : '#10b981'}`,
            borderRadius: '4px',
            marginBottom: '16px',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <strong style={{ color: hasObesity ? '#991b1b' : '#065f46' }}>
                  BMI: {calculatedData.bmi} kg/m²
                </strong>
                <span style={{ 
                  marginLeft: '12px', 
                  color: hasObesity ? '#991b1b' : '#065f46',
                  fontSize: '14px'
                }}>
                  ({calculatedData.category})
                </span>
              </div>
              {hasObesity && (
                <span style={{ color: '#ef4444', fontSize: '18px' }}>🚨</span>
              )}
            </div>
          </div>
        )}

        {/* Blood Pressure */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <div style={formGroupStyle}>
            <label style={labelStyle}>Systolic BP (mmHg) *</label>
            <input
              type="number"
              name="systolic"
              value={formData.systolic}
              onChange={handleChange}
              placeholder="e.g., 120"
              style={inputStyle}
              min="0"
              required
            />
          </div>

          <div style={formGroupStyle}>
            <label style={labelStyle}>Diastolic BP (mmHg) *</label>
            <input
              type="number"
              name="diastolic"
              value={formData.diastolic}
              onChange={handleChange}
              placeholder="e.g., 80"
              style={inputStyle}
              min="0"
              required
            />
          </div>
        </div>

        {/* Blood Pressure Alert */}
        {hasHighBP && (
          <div className="alert alert-danger">
            <strong>Hypertension Alert:</strong> Blood pressure is {formData.systolic}/{formData.diastolic} mmHg (≥ 140/90)
          </div>
        )}

        {/* Red Alert for Critical Conditions */}
        {showRedAlert && (
          <div style={{
            padding: '16px',
            backgroundColor: '#fef2f2',
            border: '2px solid #ef4444',
            borderRadius: '8px',
            marginBottom: '16px',
          }}>
            <h4 style={{ color: '#991b1b', marginBottom: '8px', display: 'flex', alignItems: 'center' }}>
              Critical Health Alert
            </h4>
            <ul style={{ marginLeft: '20px', color: '#991b1b' }}>
              {hasObesity && <li>BMI ≥ 30 (Obese) - Immediate intervention recommended</li>}
              {hasHighBP && <li>Blood Pressure ≥ 140/90 (Hypertension) - Medical attention required</li>}
            </ul>
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          style={{
            width: '100%',
            padding: '12px',
            backgroundColor: loading ? '#9ca3af' : '#3b82f6',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            fontSize: '16px',
            fontWeight: '600',
            cursor: loading ? 'not-allowed' : 'pointer',
            marginTop: '8px',
          }}
        >
          {loading ? 'Submitting...' : 'Submit Vitals'}
        </button>
      </form>
    </div>
  );
};

// Styles
const formContainerStyle = {
  backgroundColor: 'white',
  padding: '24px',
  borderRadius: '8px',
  boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
  marginBottom: '24px',
};

const formGroupStyle = {
  marginBottom: '16px',
};

const labelStyle = {
  display: 'block',
  marginBottom: '6px',
  fontSize: '14px',
  fontWeight: '500',
  color: '#374151',
};

const inputStyle = {
  width: '100%',
  padding: '10px 12px',
  fontSize: '14px',
  border: '1px solid #d1d5db',
  borderRadius: '4px',
  outline: 'none',
};

export default VitalsForm;