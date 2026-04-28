import React, { createContext, useState, useContext } from 'react';

const GlobalStateContext = createContext();

export const GlobalStateProvider = ({ children }) => {
  const CAPACITY = 74;

  const [patients, setPatients] = useState([
    { id: 'p1', name: 'James Wilson', age: 45, bed: '101-A', intakeDate: '2026-04-20', status: 'active', feverFreeDays: 2 },
    { id: 'p2', name: 'Sarah Miller', age: 32, bed: '102-B', intakeDate: '2026-04-22', status: 'active', feverFreeDays: 0 },
    { id: 'p3', name: 'Robert Chen', age: 58, bed: '103-C', intakeDate: '2026-04-23', status: 'active', feverFreeDays: 3 },
  ]);

  const [tempLogs, setTempLogs] = useState([
    { id: 't1', patientId: 'p1', date: new Date().toISOString().split('T')[0], temperature: 98.6, symptoms: false },
    // p2 has no temp log today, simulating missed
    { id: 't3', patientId: 'p3', date: new Date().toISOString().split('T')[0], temperature: 98.2, symptoms: false },
  ]);

  const [visitLogs, setVisitLogs] = useState([]);

  // Get active patients
  const activePatients = patients.filter(p => p.status === 'active');
  
  // Stats
  const deceasedCount = 0; // For KPI
  const dischargedCount = patients.filter(p => p.status === 'discharged').length;
  const totalHistorical = patients.length; 

  const addPatient = (patientData) => {
    if (activePatients.length >= CAPACITY) {
      throw new Error("Facility is at maximum capacity (74 beds). Cannot add patient.");
    }
    const newPatient = {
      ...patientData,
      id: `p${Date.now()}`,
      status: 'active',
      feverFreeDays: 0,
      intakeDate: new Date().toISOString().split('T')[0]
    };
    setPatients(prev => [...prev, newPatient]);
  };

  const dischargePatient = (patientId) => {
    setPatients(prev => prev.map(p => 
      p.id === patientId ? { ...p, status: 'discharged' } : p
    ));
  };

  const logTemperature = (patientId, temp, symptoms) => {
    const today = new Date().toISOString().split('T')[0];
    
    // Check constraint: UNIQUE(patient_id, date)
    const existingLog = tempLogs.find(log => log.patientId === patientId && log.date === today);
    if (existingLog) {
      throw new Error("Temperature already logged for this patient today.");
    }

    const t = parseFloat(temp);
    
    // Update fever free days logic
    setPatients(prev => prev.map(p => {
      if (p.id === patientId) {
        return {
          ...p,
          feverFreeDays: t > 99.0 ? 0 : p.feverFreeDays + 1
        };
      }
      return p;
    }));

    setTempLogs(prev => [...prev, {
      id: `t${Date.now()}`,
      patientId,
      date: today,
      temperature: t,
      symptoms
    }]);
  };

  const logVisit = (patientId, notes, requiresAttention) => {
    const today = new Date().toISOString().split('T')[0];
    
    // Dependency Logic: Vitals must be recorded today before visit
    const hasTempToday = tempLogs.some(log => log.patientId === patientId && log.date === today);
    if (!hasTempToday) {
      throw new Error("Vitals must be recorded before visit can be logged.");
    }

    setVisitLogs(prev => [...prev, {
      id: `v${Date.now()}`,
      patientId,
      date: today,
      notes,
      requiresAttention
    }]);
  };

  return (
    <GlobalStateContext.Provider value={{
      patients,
      activePatients,
      tempLogs,
      visitLogs,
      addPatient,
      dischargePatient,
      logTemperature,
      logVisit,
      CAPACITY,
      totalHistorical,
      deceasedCount,
      dischargedCount
    }}>
      {children}
    </GlobalStateContext.Provider>
  );
};

export const useGlobalState = () => useContext(GlobalStateContext);
