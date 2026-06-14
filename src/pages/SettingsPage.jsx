import React from 'react';
import { Key, Copy, CheckCircle, RefreshCw } from 'lucide-react';
import './SettingsPage.css'; // Optional if you want distinct styles, or I can use inline/generic styles.

export default function SettingsPage() {
  return (
    <div className="settings-container">
      <div className="dashboard-top-header">
        <div>
          <h2>Configurações</h2>
          <p className="text-secondary text-sm">Gerencie suas preferências e chaves de API da LYNN</p>
        </div>
      </div>

      <div className="settings-content glass-panel">
        <div className="settings-section">
          <h3>Integração via API</h3>
          <p className="text-secondary mb-4">Utilize a API da LYNN para enviar transcrições via Webhook ou diretamente do seu ERP.</p>
          
          <div className="api-key-box">
            <div className="api-key-header">
              <span className="api-key-label"><Key size={16}/> Chave de API (Produção)</span>
              <span className="api-status"><CheckCircle size={14}/> Ativa</span>
            </div>
            <div className="api-key-input-group">
              <input type="password" value="lynn_prod_8f92a4b1c3d5e6f7" readOnly className="api-input" />
              <button className="btn-icon-outline"><Copy size={16}/></button>
              <button className="btn-icon-outline"><RefreshCw size={16}/></button>
            </div>
            <p className="text-sm text-secondary mt-2">Nunca compartilhe sua chave de API publicamente.</p>
          </div>
        </div>

        <div className="settings-section mt-4">
          <h3>Webhooks</h3>
          <p className="text-secondary mb-4">Configure URLs para receber o JSON de insights assim que o processamento terminar.</p>
          
          <div className="form-group">
            <label>Endpoint URL</label>
            <input type="text" placeholder="https://seu-sistema.com/api/lynn-webhook" className="text-input" />
          </div>
          
          <button className="btn-lynn mt-4">Salvar Configurações</button>
        </div>
      </div>
    </div>
  );
}
