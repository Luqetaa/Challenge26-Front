import React from 'react';
import { Briefcase, User } from 'lucide-react';

export default function AccountPage() {
  return (
    <div className="dashboard-wrapper">
      <div className="dashboard-top-header">
        <div>
          <h2>Minha Conta</h2>
          <p className="text-secondary text-sm">Gerencie os dados da sua conta e assinatura</p>
        </div>
      </div>

      <div className="glass-panel" style={{ padding: '2rem', marginTop: '2rem', maxWidth: '600px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem' }}>
          <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'var(--bg-color)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <User size={40} className="text-secondary" />
          </div>
          <div>
            <h3 style={{ marginBottom: 4 }}>Jevline Kief</h3>
            <p className="text-secondary">jevline@empresa.com.br</p>
            <span className="tag-lynn-outline" style={{ display: 'inline-block', marginTop: '0.5rem' }}>Administrador</span>
          </div>
        </div>

        <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
          <h4 style={{ marginBottom: '1rem' }}>Plano Atual</h4>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem', background: 'var(--lynn-blue-light)', borderRadius: 'var(--radius-sm)' }}>
            <div>
              <strong style={{ color: 'var(--lynn-blue-dark)', display: 'block' }}>LYNN Free Plan</strong>
              <span className="text-sm" style={{ color: 'var(--lynn-blue)' }}>Acesso limitado a 100 transcrições/mês</span>
            </div>
            <button className="btn-lynn">Fazer Upgrade</button>
          </div>
        </div>
      </div>
    </div>
  );
}
