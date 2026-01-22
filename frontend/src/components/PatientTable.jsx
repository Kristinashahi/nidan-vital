import React from 'react';
import StatusBadge from './StatusBadge';

const PatientTable = ({ patients, loading }) => {
  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '40px' }}>
        <p>Loading patients...</p>
      </div>
    );
  }

  if (patients.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '40px', backgroundColor: 'white', borderRadius: '8px' }}>
        <h3 style={{ color: '#6b7280', marginBottom: '8px' }}>No patient found</h3>
        <p style={{ color: '#9ca3af', fontSize: '14px' }}>Try adjusting your search or filters</p>
      </div>
    );
  }

  return (
    <div style={{ overflowX: 'auto', backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ backgroundColor: '#f9fafb', borderBottom: '2px solid #e5e7eb' }}>
            <th style={tableHeaderStyle}>Patient ID</th>
            <th style={tableHeaderStyle}>BMI</th>
            <th style={tableHeaderStyle}>Category</th>
            <th style={tableHeaderStyle}>Blood Pressure</th>
            <th style={tableHeaderStyle}>Risk Level</th>
            <th style={tableHeaderStyle}>Last Updated</th>
          </tr>
        </thead>
        <tbody>
          {patients.map((patient) => (
            <tr key={patient.id} style={{ borderBottom: '1px solid #e5e7eb' }}>
              <td style={tableCellStyle}>
                <strong>{patient.patientId}</strong>
              </td>
              <td style={tableCellStyle}>
                {patient.bmi ? `${patient.bmi} kg/m²` : 'N/A'}
              </td>
              <td style={tableCellStyle}>
                <StatusBadge category={patient.category} />
              </td>
              <td style={tableCellStyle}>
                {patient.bloodPressure}
                {patient.systolic >= 140 || patient.diastolic >= 90 ? (
                  <span style={{ color: '#ef4444', marginLeft: '8px', fontSize: '12px' }}>⚠️ High</span>
                ) : null}
              </td>
              <td style={tableCellStyle}>
                <StatusBadge riskLevel={patient.riskLevel} />
              </td>
              <td style={tableCellStyle}>
                {patient.lastUpdated ? new Date(patient.lastUpdated).toLocaleString() : 'N/A'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const tableHeaderStyle = {
  padding: '12px 16px',
  textAlign: 'left',
  fontSize: '12px',
  fontWeight: '600',
  color: '#374151',
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
};

const tableCellStyle = {
  padding: '16px',
  fontSize: '14px',
  color: '#1f2937',
};

export default PatientTable;