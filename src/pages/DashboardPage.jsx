import React from 'react';
import { useNavigate } from 'react-router-dom';
import { mockData } from '../data/mockData';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Filter, Plus, TrendingUp, AlertCircle } from 'lucide-react';
import './DashboardPage.css';

export default function DashboardPage() {
  const navigate = useNavigate();
  const { metrics, insights, transcriptions } = mockData;

  // Fake chart data to look like the image's Analytics area chart
  const areaChartData = [
    { name: 'JAN', sales: 1000 },
    { name: 'FEB', sales: 1500 },
    { name: 'MAR', sales: 1200 },
    { name: 'APR', sales: 2500 },
    { name: 'MAY', sales: 4543 },
    { name: 'JUN', sales: 3000 },
    { name: 'JUL', sales: 3200 },
    { name: 'AUG', sales: 2800 },
  ];

  const COLORS = ['#0052CC', '#E2E8F0'];

  return (
    <div className="dashboard-wrapper">
      <div className="dashboard-top-header">
        <div>
          <h2>Dashboard</h2>
          <p className="text-secondary text-sm">Acompanhe a inteligência conversacional e performance da estratégia</p>
        </div>
        <div className="dashboard-top-actions">
          <button className="btn-icon-outline with-text"><Filter size={16}/> Filters</button>
          <button className="btn-lynn dark"><Plus size={16}/> Add Widget</button>
        </div>
      </div>

      <div className="dashboard-grid">
        {/* ROW 1: OVERVIEW */}
        <div className="overview-row">
          <div className="glass-panel overview-card main-overview">
            <div className="overview-header">
              <span className="text-secondary text-sm">Transcrições Processadas <AlertCircle size={12}/></span>
              <select className="select-mini"><option>This month</option></select>
            </div>
            <div className="overview-value-row">
              <h3>{metrics.totalTranscriptions}</h3>
              <span className="text-secondary text-sm">Total analisado</span>
            </div>
            <div className="overview-footer">
              <span className="text-sm">Novos insights: <strong>{metrics.totalInsights}</strong></span>
              <div className="mini-tags">
                <span className="tag-lynn">Upsell</span>
                <span className="tag-lynn-outline">Churn</span>
              </div>
            </div>
          </div>

          <div className="glass-panel overview-card">
            <div className="overview-header">
              <span className="text-secondary text-sm">Oportunidades <AlertCircle size={12}/></span>
            </div>
            <div className="overview-value-row">
              <h3>{metrics.upsellOpportunities}</h3>
              <div className="mini-chart-placeholder bar-placeholder">
                <div className="bar b1"></div><div className="bar b2"></div><div className="bar b3"></div>
              </div>
            </div>
            <div className="text-sm text-secondary">vs last month <span className="trend-up">↑12%</span></div>
            <div className="card-bottom-link">See Details →</div>
          </div>

          <div className="glass-panel overview-card">
            <div className="overview-header">
              <span className="text-secondary text-sm">Receita Identificada <AlertCircle size={12}/></span>
            </div>
            <div className="overview-value-row">
              <h3>{metrics.revenueOpportunity}</h3>
              <div className="mini-chart-placeholder pie-placeholder"></div>
            </div>
            <div className="text-sm text-secondary">vs last month <span className="trend-up">↑7%</span></div>
            <div className="card-bottom-link">See Details →</div>
          </div>
        </div>

        {/* ROW 2: ANALYTICS & GAUGE */}
        <div className="analytics-row">
          <div className="glass-panel analytics-card">
            <div className="analytics-header">
              <span className="text-secondary text-sm">Analytics <AlertCircle size={12}/></span>
              <div className="analytics-actions">
                <select className="select-mini"><option>This year</option></select>
                <button className="btn-icon-outline with-text mini"><Filter size={14}/> Filters</button>
              </div>
            </div>
            <div className="analytics-stats">
              <div className="stat">
                <h3>{metrics.totalInsights}</h3>
                <span className="text-secondary text-sm">insights <span className="trend-up">↑0.4%</span></span>
              </div>
              <div className="stat right">
                <h3>0.73%</h3>
                <span className="text-secondary text-sm">Conv.rate <span className="trend-up">↑13%</span></span>
              </div>
            </div>
            <div className="chart-container">
              <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={areaChartData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--lynn-blue)" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="var(--lynn-blue)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.3} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#6B778C'}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#6B778C'}} />
                  <RechartsTooltip />
                  <Area type="monotone" dataKey="sales" stroke="var(--lynn-blue)" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="glass-panel gauge-card">
            <div className="analytics-header">
              <span className="text-secondary text-sm">Performance LYNN <AlertCircle size={12}/></span>
            </div>
            <div className="gauge-container">
              {/* Fake semi circle gauge using PieChart */}
              <ResponsiveContainer width="100%" height={180}>
                <PieChart>
                  <Pie
                    data={[{value: 70}, {value: 30}]}
                    cx="50%"
                    cy="100%"
                    startAngle={180}
                    endAngle={0}
                    innerRadius={90}
                    outerRadius={110}
                    paddingAngle={0}
                    dataKey="value"
                    stroke="none"
                  >
                    <Cell fill="var(--lynn-blue)" />
                    <Cell fill="#E2E8F0" />
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="gauge-text">
                <h2>70%</h2>
                <span className="text-secondary text-sm">Since yesterday</span>
              </div>
            </div>
            <div className="gauge-legend">
              <div className="legend-item">
                <span className="legend-color blue"></span> Total Acertos <span className="legend-value">For week</span>
              </div>
              <div className="legend-item">
                <span className="legend-color light"></span> Média <span className="legend-value">For today</span>
              </div>
            </div>
            <div className="card-bottom-link">See Details →</div>
          </div>
        </div>

        {/* ROW 3: TABLE */}
        <div className="bottom-row">
          <div className="glass-panel table-card">
            <div className="analytics-header">
              <span className="text-secondary text-sm">Top Insights Identificados <AlertCircle size={12}/></span>
              <div className="card-bottom-link" style={{borderTop: 'none', padding: 0}}>See Details →</div>
            </div>
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Cliente</th>
                  <th>Tipo</th>
                  <th>Produto Recomendado</th>
                  <th>Valor</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {insights.map(insight => {
                  const transc = transcriptions.find(t => t.id === insight.transcriptionId);
                  return (
                    <tr key={insight.id} onClick={() => navigate(`/analysis/${insight.id}`)} className="clickable-row">
                      <td>
                        <div className="table-product">
                          <div className="table-product-icon"><TrendingUp size={14}/></div>
                          <span>{transc?.clientName}</span>
                        </div>
                      </td>
                      <td>{insight.type}</td>
                      <td>{insight.opportunity.product}</td>
                      <td>{insight.opportunity.estimatedValue}</td>
                      <td>
                        <span className={`status-pill ${insight.severity}`}>{insight.severity}</span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
