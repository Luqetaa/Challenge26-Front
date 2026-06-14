import React from 'react';
import { BarChart2, Download } from 'lucide-react';

export default function ReportsPage() {
  return (
    <div className="dashboard-wrapper">
      <div className="dashboard-top-header">
        <div>
          <h2>Relatórios</h2>
          <p className="text-secondary text-sm">Gere e baixe relatórios consolidados de inteligência</p>
        </div>
        <button className="btn-lynn"><Download size={16} className="mr-2"/> Exportar CSV</button>
      </div>

      <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center', marginTop: '2rem' }}>
        <BarChart2 size={48} className="text-secondary" style={{ margin: '0 auto 1rem', opacity: 0.5 }} />
        <h3>Módulo de Relatórios em Breve</h3>
        <p className="text-secondary" style={{ maxWidth: '400px', margin: '0 auto' }}>
          Esta seção permitirá a criação de relatórios customizados filtrando transcrições por período, 
          tipo de insight e persona.
        </p>
      </div>
    </div>
  );
}
