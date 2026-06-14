import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { mockData } from '../data/mockData';
import { ArrowLeft, Play, Calendar, User, Tag, CheckCircle } from 'lucide-react';
import './AnalysisDetailPage.css';

export default function AnalysisDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const insight = mockData.insights.find(i => i.id === parseInt(id));
  if (!insight) return <div>Insight não encontrado</div>;
  
  const transcription = mockData.transcriptions.find(t => t.id === insight.transcriptionId);

  return (
    <div className="analysis-detail-container">
      <button className="btn-back" onClick={() => navigate(-1)}>
        <ArrowLeft size={20} /> Voltar
      </button>

      <div className="detail-header glass-panel">
        <div className="detail-title-row">
          <h2>{transcription.clientName}</h2>
          <span className={`badge-severity ${insight.severity}`}>
            {insight.severity === 'hot' ? 'Alta Prioridade' : 'Média Prioridade'}
          </span>
        </div>
        
        <div className="detail-meta">
          <div className="meta-item"><Tag size={16} /> {transcription.industry}</div>
          <div className="meta-item"><Calendar size={16} /> {transcription.submittedAt}</div>
          <div className="meta-item"><User size={16} /> {transcription.submittedBy}</div>
        </div>
      </div>

      <div className="detail-grid">
        <div className="detail-main">
          <div className="glass-panel section-card">
            <h3>Trecho Relevante da Transcrição</h3>
            <div className="transcription-excerpt">
              <Play size={20} className="play-icon" />
              <p>
                {/* Simulated highlight for the rawQuote */}
                {transcription.rawExcerpt.split(insight.pain.rawQuote).map((part, index, array) => (
                  <React.Fragment key={index}>
                    {part}
                    {index < array.length - 1 && <span className="highlight-text">{insight.pain.rawQuote}</span>}
                  </React.Fragment>
                ))}
              </p>
            </div>
          </div>

          <div className="glass-panel section-card">
            <h3>Output Estruturado (IA)</h3>
            <pre className="json-viewer">
              <code>
{JSON.stringify(insight, null, 2)}
              </code>
            </pre>
          </div>
        </div>

        <div className="detail-sidebar">
          <div className="glass-panel section-card action-card">
            <h3>Recomendação LYNN</h3>
            <div className="recommendation-box">
              <div className="rec-product">{insight.opportunity.product}</div>
              <div className="rec-module">Módulo: {insight.opportunity.module}</div>
              {insight.opportunity.estimatedValue !== "R$ 0,00" && (
                <div className="rec-value">Valor Est.: {insight.opportunity.estimatedValue}</div>
              )}
            </div>
            
            <div className="action-buttons">
              <button className="btn-primary"><CheckCircle size={18}/> Gerar Proposta</button>
              <button className="btn-secondary">Agendar Follow-up</button>
            </div>
          </div>

          <div className="glass-panel section-card">
            <h3>Análise de Sentimento</h3>
            <div className="sentiment-gauge">
              <div className="gauge-bar">
                <div 
                  className="gauge-fill" 
                  style={{ width: `${insight.sentiment.score * 100}%`, background: insight.sentiment.score > 0.5 ? 'var(--lynn-blue)' : 'var(--status-hot)' }}
                ></div>
              </div>
              <div className="sentiment-label">{insight.sentiment.label} ({insight.sentiment.score * 100}%)</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
