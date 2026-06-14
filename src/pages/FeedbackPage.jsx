import React from 'react';
import { MessageSquare, Send } from 'lucide-react';

export default function FeedbackPage() {
  return (
    <div className="dashboard-wrapper">
      <div className="dashboard-top-header">
        <div>
          <h2>Feedback do Produto</h2>
          <p className="text-secondary text-sm">Ajude-nos a melhorar a inteligência da LYNN relatando sua experiência</p>
        </div>
      </div>

      <div className="glass-panel" style={{ padding: '2rem', marginTop: '2rem', maxWidth: '600px' }}>
        <div style={{ marginBottom: '1.5rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500, color: 'var(--text-primary)' }}>
            Como você avalia a precisão dos insights desta semana?
          </label>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            {[1,2,3,4,5].map(n => (
              <button key={n} className="btn-icon-outline" style={{ width: 40, height: 40 }}>{n}</button>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: '1.5rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500, color: 'var(--text-primary)' }}>
            O que poderíamos melhorar ou qual novo recurso você gostaria de ver?
          </label>
          <textarea 
            style={{ width: '100%', minHeight: '120px', padding: '1rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', outline: 'none', resize: 'vertical' }}
            placeholder="Digite seu feedback aqui..."
          ></textarea>
        </div>

        <button className="btn-lynn"><Send size={16} style={{ marginRight: '0.5rem' }}/> Enviar Feedback</button>
      </div>
    </div>
  );
}
