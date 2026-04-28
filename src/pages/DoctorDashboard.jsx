import React, { useState } from 'react';
import { useGlobalState } from '../context/GlobalState';
import { UserCog } from 'lucide-react';

export default function DoctorDashboard() {
  const { activePatients, tempLogs, visitLogs, logVisit } = useGlobalState();
  const today = new Date().toISOString().split('T')[0];

  const [visitInputs, setVisitInputs] = useState({});
  const [errorMsg, setErrorMsg] = useState('');

  const handleLog = (patientId) => {
    setErrorMsg('');
    try {
      const val = visitInputs[patientId];
      if (!val) throw new Error("Please enter notes for the visit.");
      logVisit(patientId, val, false);
      setVisitInputs(prev => ({ ...prev, [patientId]: '' }));
    } catch (err) {
      setErrorMsg(err.message);
    }
  };

  return (
    <div>
      <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <UserCog /> Doctor Rounds
      </h2>

      {errorMsg && (
        <div className="badge badge-danger" style={{ marginBottom: '1rem', padding: '0.75rem', fontSize: '0.875rem' }}>
          {errorMsg}
        </div>
      )}

      <div className="grid-layout">
        {activePatients.map(patient => {
          const hasLoggedTempToday = tempLogs.some(log => log.patientId === patient.id && log.date === today);
          const hasVisitToday = visitLogs.some(log => log.patientId === patient.id && log.date === today);
          
          if (!hasLoggedTempToday && !hasVisitToday) return null; // Can't visit without vitals

          return (
            <div key={patient.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <h3 style={{ margin: 0, fontSize: '1.125rem' }}>{patient.name}</h3>
                  <p style={{ margin: 0, fontSize: '0.875rem' }}>Bed: {patient.bed}</p>
                </div>
                {hasVisitToday ? 
                  <span className="badge badge-success">Cleared</span> :
                  <span className="badge badge-warning">Pending Visit</span>
                }
              </div>

              {!hasVisitToday ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: 'auto' }}>
                  <textarea
                    className="input-field"
                    placeholder="Clinical notes..."
                    rows={2}
                    value={visitInputs[patient.id] || ''}
                    onChange={e => setVisitInputs(prev => ({ ...prev, [patient.id]: e.target.value }))}
                  />
                  <button className="btn btn-primary" onClick={() => handleLog(patient.id)}>Log Visit</button>
                </div>
              ) : (
                <div style={{ background: 'var(--bg-color)', padding: '0.75rem', borderRadius: 'var(--radius-md)', fontSize: '0.875rem', marginTop: 'auto' }}>
                  <strong>Notes:</strong> {visitLogs.find(v => v.patientId === patient.id && v.date === today)?.notes}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
