import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useGlobalState } from '../context/GlobalState';
import { Activity, LogOut, Bell } from 'lucide-react';

export default function Navigation() {
  const { userRole, logout } = useAuth();
  const { activePatients, tempLogs, CAPACITY } = useGlobalState();
  
  // Calculate missed temps today
  const today = new Date().toISOString().split('T')[0];
  const logsToday = tempLogs.filter(log => log.date === today).length;
  const missedTempsCount = activePatients.length - logsToday;

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Activity size={24} color="var(--primary)" />
        Quarantine Facility
      </div>
      <div className="navbar-actions">
        <div style={{ marginRight: '1rem' }}>
          <span className="badge badge-neutral">Role: {userRole.charAt(0).toUpperCase() + userRole.slice(1)}</span>
        </div>
        
        {userRole === 'admin' && (
          <div style={{ marginRight: '1rem', fontWeight: 500 }}>
            Capacity: {activePatients.length} / {CAPACITY}
          </div>
        )}
        
        {userRole === 'nurse' && missedTempsCount > 0 && (
          <div className="badge badge-danger">
            <Bell size={14} style={{ marginRight: '4px' }} />
            {missedTempsCount} Missed Temp{missedTempsCount !== 1 ? 's' : ''}
          </div>
        )}

        <button className="btn btn-outline" onClick={logout} style={{ padding: '0.5rem 1rem' }}>
          <LogOut size={16} /> Logout
        </button>
      </div>
    </nav>
  );
}
