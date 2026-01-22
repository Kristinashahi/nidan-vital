import React, { useState, useEffect } from 'react';
import { observationAPI } from '../services/api';
import SearchBar from './SearchBar';
import FilterButtons from './FilterButtons';
import PatientTable from './PatientTable';
import VitalsForm from './VitalsForm';

const Dashboard = () => {
  const [patients, setPatients] = useState([]);
  const [filteredPatients, setFilteredPatients] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  // Fetch patients on component mount
  useEffect(() => {
    fetchPatients();
  }, []);

  // Apply filters whenever search term, active filter, or patients change
  useEffect(() => {
    applyFilters();
  }, [searchTerm, activeFilter, patients]);

  const fetchPatients = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await observationAPI.getAll();
      setPatients(response.data || []);
    } catch (err) {
      console.error('Error fetching patients:', err);
      setError('Failed to load patient data. Please ensure the backend server is running.');
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...patients];

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(patient =>
        patient.patientId?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply category filter
    if (activeFilter !== 'all') {
      filtered = filtered.filter(patient =>
        patient.category?.toLowerCase() === activeFilter.toLowerCase()
      );
    }

    setFilteredPatients(filtered);
  };

  const handleSubmitVitals = async (formData) => {
    setSubmitting(true);
    setError(null);
    setSuccessMessage(null);

    try {
      await observationAPI.create({
        patientId: formData.patientId,
        height: parseFloat(formData.height),
        weight: parseFloat(formData.weight),
        systolic: parseFloat(formData.systolic),
        diastolic: parseFloat(formData.diastolic),
      });

      setSuccessMessage(`Vitals successfully recorded for Patient ${formData.patientId}`);
      
      // Refresh patient list
      await fetchPatients();

      // Clear success message after 3 seconds
      setTimeout(() => setSuccessMessage(null), 3000);
    } catch (err) {
      console.error('Error submitting vitals:', err);
      setError('Failed to submit vitals. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container" style={{ paddingTop: '20px' }}>
      {/* Header */}
      <header style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '32px', fontWeight: 'bold', color: '#1f2937', marginBottom: '8px' }}>
          Clinical Workflow Dashboard
        </h1>
        <p style={{ color: '#6b7280', fontSize: '16px' }}>
          FHIR R4 Patient Vitals Management System
        </p>
      </header>

      {/* Success Message */}
      {successMessage && (
        <div className="alert alert-success">
          {successMessage}
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="alert alert-danger">
          {error}
        </div>
      )}

      {/* Vitals Entry Form */}
      <VitalsForm onSubmit={handleSubmitVitals} loading={submitting} />

      {/* Patient Registry Section */}
      <div style={{ marginTop: '32px' }}>
        <h2 style={{ fontSize: '24px', fontWeight: '600', color: '#1f2937', marginBottom: '16px' }}>
          Patient Registry
        </h2>

        {/* Search Bar */}
        <SearchBar
          value={searchTerm}
          onChange={setSearchTerm}
          placeholder="Search by Patient ID..."
        />

        {/* Filter Buttons */}
        <FilterButtons
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
        />

        {/* Results Count */}
        <div style={{ marginBottom: '12px', color: '#6b7280', fontSize: '14px' }}>
          Showing {filteredPatients.length} of {patients.length} patients
          {activeFilter !== 'all' && ` (filtered by: ${activeFilter})`}
          {searchTerm && ` (search: "${searchTerm}")`}
        </div>

        {/* Patient Table */}
        <PatientTable patients={filteredPatients} loading={loading} />
      </div>
    </div>
  );
};

export default Dashboard;