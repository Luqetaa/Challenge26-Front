import React from 'react';
import { mockData } from '../data/mockData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, LabelList } from 'recharts';
import { ShieldAlert, AlertCircle, Filter } from 'lucide-react';
import './QAPage.css';

export default function QAPage() {
  const { qaIssues } = mockData;

  // Transform data for chart
  const chartData = qaIssues.map(issue => ({
    name: issue.module,
    frequencia: issue.frequency
  })).sort((a, b) => b.frequencia - a.frequencia);

  const getSeverityLabel = (severity) => {
    switch(severity) {
      case 'critical': return <span className="badge-qa critical">Crítico</span>;
      case 'high': return <span className="badge-qa high">Alto</span>;
      case 'medium': return <span className="badge-qa medium">Médio</span>;
      default: return <span className="badge-qa low">Baixo</span>;
    }
  };

  return (
    <div className="qa-container">
      <div className="qa-header">
        <div className="header-title">
          <ShieldAlert size={32} className="text-totvs-blue" />
          <h2>Painel de Produto / QA</h2>
        </div>
        <p className="text-secondary">Fricções e bugs reportados pelos clientes durante as reuniões.</p>
      </div>

      <div className="qa-grid">
        <div className="qa-main glass-panel">
          <div className="qa-toolbar">
            <h3>Top Fricções Identificadas</h3>
            <button className="btn-filter"><Filter size={16}/> Filtrar</button>
          </div>

          <div className="issues-list">
            {qaIssues.map(issue => (
              <div key={issue.id} className="issue-card">
                <div className="issue-header">
                  <div className="issue-title-group">
                    <AlertCircle size={20} className={`icon-${issue.severity}`} />
                    <h4>{issue.module}</h4>
                  </div>
                  {getSeverityLabel(issue.severity)}
                </div>
                
                <p className="issue-desc">{issue.description}</p>
                
                <div className="issue-quotes">
                  <strong>Citações Reais:</strong>
                  <ul>
                    {issue.rawQuotes.map((quote, idx) => (
                      <li key={idx}>"{quote}"</li>
                    ))}
                  </ul>
                </div>
                
                <div className="issue-footer">
                  <span className="frequency-badge">Mencionado {issue.frequency} vezes</span>
                  <button className="btn-link">Ver Transcrições Relacionadas</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="qa-sidebar">
          <div className="glass-panel chart-panel">
            <h3>Frequência por Módulo</h3>
            <div className="qa-chart-wrapper">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData} layout="vertical" margin={{ left: 40, right: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} opacity={0.2} />
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} />
                  <RechartsTooltip cursor={{fill: 'rgba(0,52,94,0.05)'}}/>
                  <Bar dataKey="frequencia" fill="var(--totvs-blue)" radius={[0, 4, 4, 0]}>
                    <LabelList dataKey="frequencia" position="right" />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
