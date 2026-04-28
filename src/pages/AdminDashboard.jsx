import React, { useState } from 'react';
import { useGlobalState } from '../context/GlobalState';
import { Shield } from 'lucide-react';

export default function AdminDashboard() {
  const { 
    activePatients, 
    addPatient, 
    dischargePatient, 
    visitLogs, 
    totalHistorical, 
    deceasedCount, 
    dischargedCount, 
    CAPACITY 
  } = useGlobalState();
  const today = new Date().toISOString().split('T')[0];

  const [newPatient, setNewPatient] = useState({ name: '', age: '', bed: '' });
  const [errorMsg, setErrorMsg] = useState('');

  const handleAddSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');
    try {
      if (!newPatient.name || !newPatient.age || !newPatient.bed) {
        throw new Error("All fields are required.");
      }
      addPatient(newPatient);
      setNewPatient({ name: '', age: '', bed: '' });
    } catch (err) {
      setErrorMsg(err.message);
    }
  };

  const recoveryRate = totalHistorical > 0 ? ((dischargedCount / totalHistorical) * 100).toFixed(1) : 0;
  const mortalityRate = totalHistorical > 0 ? ((deceasedCount / totalHistorical) * 100).toFixed(1) : 0;

  return (
    <div>
      <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <Shield /> System Administration
      </h2>

      {errorMsg && (
        <div className="badge badge-danger" style={{ marginBottom: '1rem', padding: '0.75rem', fontSize: '0.875rem' }}>
          {errorMsg}
        </div>
      )}

      {/* KPIs */}
      <div className="grid-layout" style={{ marginBottom: '2rem' }}>
        <div className="card stat-card">
          <div className="stat-card-header">
            <span className="stat-label">Active Capacity</span>
            <span className="badge badge-neutral">{activePatients.length} / {CAPACITY}</span>
          </div>
          <div className="stat-value">{activePatients.length}</div>
        </div>
        <div className="card stat-card">
          <div className="stat-card-header">
            <span className="stat-label">Recovery Rate</span>
          </div>
          <div className="stat-value" style={{ color: 'var(--success)' }}>{recoveryRate}%</div>
        </div>
        <div className="card stat-card">
          <div className="stat-card-header">
            <span className="stat-label">Mortality Rate</span>
          </div>
          <div className="stat-value">{mortalityRate}%</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 400px) 1fr', gap: '2rem' }}>
        {/* Add Patient */}
        <div className="card">
          <h3 style={{ marginBottom: '1rem' }}>Admit Patient</h3>
          <form onSubmit={handleAddSubmit}>
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" className="input-field" value={newPatient.name} onChange={e => setNewPatient({...newPatient, name: e.target.value})} />
            </div>
            <div className="form-group">
              <label>Age</label>
              <input type="number" className="input-field" value={newPatient.age} onChange={e => setNewPatient({...newPatient, age: e.target.value})} />
            </div>
            <div className="form-group">
              <label>Bed Location</label>
              <input type="text" className="input-field" value={newPatient.bed} onChange={e => setNewPatient({...newPatient, bed: e.target.value})} />
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>Admit to Facility</button>
          </form>
        </div>

        {/* Discharge Queue */}
        <div className="card" style={{ overflowX: 'auto' }}>
          <h3 style={{ marginBottom: '1rem' }}>Discharge Queue</h3>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Patient</th>
                  <th>Fever Free</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {activePatients.length === 0 && (
                  <tr>
                    <td colSpan={4} style={{ textAlign: 'center', padding: '2rem' }}>No active patients.</td>
                  </tr>
                )}
                {activePatients.map(patient => {
                  const hasVisitToday = visitLogs.some(v => v.patientId === patient.id && v.date === today);
                  // Discharge logic: 3+ days fever free AND doctor cleared today
                  const isEligible = patient.feverFreeDays >= 3 && hasVisitToday;
                  
                  return (
                    <tr key={patient.id}>
                      <td>
                        <strong>{patient.name}</strong><br/>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Bed: {patient.bed}</span>
                      </td>
                      <td>
                        <span className={patient.feverFreeDays >= 3 ? "badge badge-success" : "badge badge-neutral"}>
                          {patient.feverFreeDays} Days
                        </span>
                      </td>
                      <td>
                        {hasVisitToday ? 'Cleared by Dr.' : 'Awaiting Dr.'}
                      </td>
                      <td>
                        <button 
                          className="btn btn-danger" 
                          disabled={!isEligible}
                          onClick={() => dischargePatient(patient.id)}
                          style={{ padding: '0.5rem 1rem' }}
                        >
                          Discharge
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
