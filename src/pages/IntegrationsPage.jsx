import React from 'react';
import { Link2, Plus } from 'lucide-react';

export default function IntegrationsPage() {
  return (
    <div className="dashboard-wrapper">
      <div className="dashboard-top-header">
        <div>
          <h2>Integrações</h2>
          <p className="text-secondary text-sm">Conecte a LYNN com seus sistemas preferidos</p>
        </div>
        <button className="btn-lynn"><Plus size={16} className="mr-2"/> Nova Conexão</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginTop: '2rem' }}>
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ width: 40, height: 40, background: 'var(--lynn-blue-light)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--lynn-blue)' }}>
            <Link2 size={24} />
          </div>
          <div>
            <h4 style={{ marginBottom: 4 }}>TOTVS RM</h4>
            <span className="text-sm text-secondary">Conectado (Ativo)</span>
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ width: 40, height: 40, background: 'var(--bg-color)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)' }}>
            <Link2 size={24} />
          </div>
          <div>
            <h4 style={{ marginBottom: 4 }}>TOTVS Protheus</h4>
            <span className="text-sm text-secondary">Não conectado</span>
          </div>
        </div>
      </div>
    </div>
  );
}
