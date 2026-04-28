import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Shield, Stethoscope, UserCog } from 'lucide-react';

export default function Login() {
  const { login } = useAuth();

  return (
    <div className="app-container" style={{ alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, var(--bg-color), #e2e8f0)' }}>
      <div className="card animate-fade-in" style={{ maxWidth: '400px', width: '100%', textAlign: 'center' }}>
        <h2 style={{ marginBottom: '0.5rem', color: 'var(--primary)' }}>Quarantine System </h2>
        <p style={{ marginBottom: '2rem' }}>Please select your role to continue to the dashboard.</p>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <button className="btn btn-outline" style={{ justifyContent: 'flex-start', padding: '1rem' }} onClick={() => login('nurse')}>
            <Stethoscope size={20} color="var(--success)" />
            Login as Nurse
          </button>
          <button className="btn btn-outline" style={{ justifyContent: 'flex-start', padding: '1rem' }} onClick={() => login('doctor')}>
            <UserCog size={20} color="var(--primary)" />
            Login as Doctor
          </button>
          <button className="btn btn-outline" style={{ justifyContent: 'flex-start', padding: '1rem' }} onClick={() => login('admin')}>
            <Shield size={20} color="var(--warning)" />
            Login as Admin
          </button>
        </div>
      </div>
    </div>
  );
}
