import React, { useState } from 'react';
import { useGlobalState } from '../context/GlobalState';
import FeverProgressBar from '../components/FeverProgressBar';
import { Thermometer } from 'lucide-react';

export default function NurseDashboard() {
  const { activePatients, tempLogs, logTemperature } = useGlobalState();
  const today = new Date().toISOString().split('T')[0];

  const [tempInputs, setTempInputs] = useState({});
  const [errorMsg, setErrorMsg] = useState('');

  const handleLog = (patientId) => {
    setErrorMsg('');
    try {
      const val = tempInputs[patientId];
      if (!val) throw new Error("Please enter a temperature.");
      logTemperature(patientId, val, false);
      setTempInputs(prev => ({ ...prev, [patientId]: '' }));
    } catch (err) {
      setErrorMsg(err.message);
    }
  };

  return (
    <div>
      <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <Thermometer /> Nurse Ward View
      </h2>
      
      {errorMsg && (
        <div className="badge badge-danger" style={{ marginBottom: '1rem', padding: '0.75rem', fontSize: '0.875rem' }}>
          {errorMsg}
        </div>
      )}

      <div className="grid-layout">
        {activePatients.map(patient => {
          const hasLoggedToday = tempLogs.some(log => log.patientId === patient.id && log.date === today);
          const latestLog = tempLogs.filter(t => t.patientId === patient.id).pop();
          
          return (
            <div key={patient.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', borderTop: hasLoggedToday ? '4px solid var(--success)' : '4px solid var(--warning)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <h3 style={{ margin: 0, fontSize: '1.125rem' }}>{patient.name}</h3>
                  <p style={{ margin: 0, fontSize: '0.875rem' }}>Bed: {patient.bed} | Age: {patient.age}</p>
                </div>
                {!hasLoggedToday && <span className="badge badge-warning">Needs Temp</span>}
                {hasLoggedToday && <span className="badge badge-success">Logged</span>}
              </div>

              <FeverProgressBar days={patient.feverFreeDays} />
              
              <div style={{ background: 'var(--bg-color)', padding: '0.75rem', borderRadius: 'var(--radius-md)', fontSize: '0.875rem' }}>
                <strong>Last Temp:</strong> {latestLog ? `${latestLog.temperature}°F` : 'None'}
              </div>

              {!hasLoggedToday ? (
                <div style={{ display: 'flex', gap: '0.5rem', marginTop: 'auto' }}>
                  <input 
                    type="number" 
                    step="0.1"
                    className="input-field" 
                    placeholder="e.g. 98.6"
                    value={tempInputs[patient.id] || ''}
                    onChange={e => setTempInputs(prev => ({ ...prev, [patient.id]: e.target.value }))}
                    style={{ flex: 1 }}
                  />
                  <button className="btn btn-primary" onClick={() => handleLog(patient.id)}>Save</button>
                </div>
              ) : (
                <button className="btn btn-outline" disabled style={{ marginTop: 'auto' }}>Temperature Logged Today</button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
