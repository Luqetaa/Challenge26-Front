export const mockData = {
  users: [
    { id: 1, name: "Ana Silva", role: "Vendedora Sênior", persona: "Vendas", product: "TOTVS RM", avatar: "AS" },
    { id: 2, name: "Carlos Pereira", role: "Customer Success", persona: "CS", product: "Protheus", avatar: "CP" },
    { id: 3, name: "Fernanda Costa", role: "Product Owner", persona: "QA", product: "TOTVS RH", avatar: "FC" },
    { id: 4, name: "João Mesquita", role: "Diretor de Operações", persona: "Liderança", product: "Todos", avatar: "JM" }
  ],
  
  transcriptions: [
    {
      id: "1247082",
      clientName: "Empresa Cliente Saúde",
      industry: "Saúde",
      currentProduct: "TOTVS RM",
      submittedBy: "Ana Silva",
      submittedAt: "2026-03-18 16:47:22",
      status: "COMPLETED",
      duration: "01:39:13",
      meetingType: "VIDEO",
      npsScore: 8,
      rawExcerpt: "[LOCUTOR 3]: ...Nós somos um segmento de saúde, com o funcionamento 24 horas, então a maioria das atividades do ponto é terceirizado... a nossa preocupação muito é o que? Então, a gente tem esse portal desenvolvido internamente, mas hoje, por N motivos, ele está com alguns problemas e a gente pensou, então, em trocar. Qual foi o primeiro que a gente pensou? RM, por causa de integração e tudo mais..."
    },
    {
      id: "1247083",
      clientName: "Indústria ABC",
      industry: "Manufatura",
      currentProduct: "Protheus",
      submittedBy: "Carlos Pereira",
      submittedAt: "2026-06-12 10:15:00",
      status: "COMPLETED",
      duration: "00:45:00",
      meetingType: "AUDIO",
      npsScore: 6,
      rawExcerpt: "Cliente: Estamos tendo muita dificuldade com o fechamento do mês, o sistema fica lento e a equipe de contabilidade tem reclamado bastante de travamentos na tela de faturamento."
    },
    {
      id: "1247084",
      clientName: "Varejo Express",
      industry: "Varejo",
      currentProduct: "TOTVS Varejo",
      submittedBy: "Ana Silva",
      submittedAt: "2026-06-13 14:30:00",
      status: "COMPLETED",
      duration: "01:10:00",
      meetingType: "VIDEO",
      npsScore: 9,
      rawExcerpt: "Cliente: O PDV tem nos atendido bem, mas a gente queria saber se existe algum módulo adicional para fidelização de clientes e gestão de cashback, porque a concorrência está fazendo isso e estamos perdendo vendas."
    }
  ],
  
  insights: [
    {
      id: 1,
      transcriptionId: "1247082",
      type: "upsell",
      severity: "hot",
      pain: { description: "Problemas no portal de ponto desenvolvido internamente.", rawQuote: "esse portal desenvolvido internamente... está com alguns problemas e a gente pensou, então, em trocar." },
      opportunity: { product: "TOTVS Meu RH / ClockIn", module: "Autosserviço e Ponto Eletrônico", estimatedValue: "R$ 45.000,00" },
      competitor: { name: "Desenvolvimento Interno", mentioned: true },
      sentiment: { score: 0.8, label: "Otimista" }
    },
    {
      id: 2,
      transcriptionId: "1247083",
      type: "churn_risk",
      severity: "hot",
      pain: { description: "Lentidão e travamentos no fechamento do mês e tela de faturamento.", rawQuote: "o sistema fica lento e a equipe de contabilidade tem reclamado bastante de travamentos" },
      opportunity: { product: "Consultoria Protheus", module: "Faturamento", estimatedValue: "R$ 0,00" },
      competitor: { name: "Nenhum", mentioned: false },
      sentiment: { score: 0.3, label: "Frustrado" }
    },
    {
      id: 3,
      transcriptionId: "1247084",
      type: "upsell",
      severity: "warm",
      pain: { description: "Necessidade de programa de fidelidade e cashback para não perder vendas.", rawQuote: "concorrência está fazendo isso e estamos perdendo vendas" },
      opportunity: { product: "TOTVS CRM / Fidelização", module: "Gestão de Clientes", estimatedValue: "R$ 22.000,00" },
      competitor: { name: "Concorrência não especificada", mentioned: true },
      sentiment: { score: 0.7, label: "Neutro/Positivo" }
    }
  ],
  
  metrics: {
    totalTranscriptions: 142,
    totalInsights: 89,
    upsellOpportunities: 45,
    churnRisks: 12,
    revenueAtRisk: "R$ 150.000,00",
    revenueOpportunity: "R$ 480.000,00"
  },
  
  qaIssues: [
    { id: 1, module: "Faturamento Protheus", description: "Travamento na emissão de nota durante fechamento do mês", frequency: 14, severity: "critical", rawQuotes: ["tela trava", "não conseguimos faturar"] },
    { id: 2, module: "Meu RH", description: "Upload de atestado falha em iOS", frequency: 8, severity: "high", rawQuotes: ["meu celular não sobe a foto", "dá erro no app"] },
    { id: 3, module: "RM Ponto", description: "Dificuldade na aprovação em lote", frequency: 5, severity: "medium", rawQuotes: ["demora muito pra selecionar", "não acho o botão"] }
  ]
};
