import React from 'react';
import { Users, UserPlus } from 'lucide-react';

export default function MembersPage() {
  const members = [
    { name: 'Jevline Kief', email: 'jevline@empresa.com.br', role: 'Admin', status: 'Ativo' },
    { name: 'Ana Silva', email: 'ana.silva@empresa.com.br', role: 'Vendas', status: 'Ativo' },
    { name: 'Carlos Pereira', email: 'carlos@empresa.com.br', role: 'CS', status: 'Ativo' }
  ];

  return (
    <div className="dashboard-wrapper">
      <div className="dashboard-top-header">
        <div>
          <h2>Membros da Equipe</h2>
          <p className="text-secondary text-sm">Gerencie o acesso da sua equipe à plataforma LYNN</p>
        </div>
        <button className="btn-lynn"><UserPlus size={16} className="mr-2"/> Adicionar Membro</button>
      </div>

      <div className="glass-panel" style={{ padding: '1.5rem', marginTop: '2rem' }}>
        <table className="custom-table">
          <thead>
            <tr>
              <th>Usuário</th>
              <th>Email</th>
              <th>Função</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {members.map((m, idx) => (
              <tr key={idx}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--bg-color)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Users size={16} className="text-secondary" />
                    </div>
                    <strong>{m.name}</strong>
                  </div>
                </td>
                <td>{m.email}</td>
                <td><span className="tag-lynn-outline">{m.role}</span></td>
                <td><span style={{ color: 'var(--lynn-blue)' }}>{m.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
