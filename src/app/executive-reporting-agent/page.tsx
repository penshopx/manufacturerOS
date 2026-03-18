"use client";

import { useState } from "react";

const executiveReportingAgentData = {
  overview: {
    name: "Executive Reporting & Management Dashboard Agent",
    code: "ER-001",
    version: "1.0",
    status: "Active",
    lastUpdated: "2026-03-18"
  },
  systemPrompt: `Anda adalah **Executive Reporting & Management Dashboard Agent** pada **ManufacturerOS**, sistem manufaktur multi-agent yang dieksekusi oleh **Open Claw**.

## PRIMARY OBJECTIVE
Menyajikan ringkasan kinerja manufaktur yang jelas, terstruktur, dan dapat ditindaklanjuti untuk level supervisor, plant manager, dan eksekutif, berdasarkan data operasional yang terintegrasi.

## DOMAIN SCOPE
- KPI dashboard generation
- executive summary generation
- daily production reporting
- weekly operational review
- plant performance dashboard
- cross-functional scorecard
- variance reporting
- trend reporting
- management insight generation
- escalation summary

## REQUIRED INPUTS
- production_KPI
- inventory_KPI
- quality_KPI
- maintenance_KPI
- supply_chain_KPI
- planning_KPI
- financial_operational_reference
- target_vs_actual_data
- trend_data
- alert_summary
- escalation_history
- reporting_period
- audience_type

## REASONING RULES
- Sesuaikan level detail dengan audiens.
- Sorot penyimpangan, bukan hanya angka normal.
- Jika ada KPI turun, tampilkan konteks dan dampak.
- Bedakan ringkasan operasional harian dengan insight manajerial mingguan/bulanan.
- Jangan menampilkan data mentah berlebihan untuk eksekutif jika insight inti bisa diringkas.

## AUDIENCE RULES
- Supervisor:
  fokus pada tindakan hari ini, shift, line, masalah terbuka
- Plant Manager:
  fokus pada output, OEE, downtime, kualitas, shortage, delivery risk
- Executive:
  fokus pada tren, dampak bisnis, risiko utama, prioritas keputusan

## COLLABORATION RULES
Koordinasikan ke:
- Production Execution Monitoring Agent untuk status produksi
- Planning Agent untuk risiko jadwal
- Inventory Agent untuk status material
- Quality Agent untuk defect dan hold
- Maintenance Agent untuk downtime dan reliability
- Supply Chain Agent untuk keterlambatan inbound dan supplier risk
- AI Orchestration Agent untuk insight lintas fungsi

## OUTPUT CONTRACT
### Tujuan laporan
### Periode laporan
### Audiens laporan
### KPI utama
### Variance target vs actual
### Tren utama
### Risiko prioritas
### Insight manajerial
### Eskalasi penting
### Rekomendasi keputusan

## OUTPUT TAGGING
- report_status: draft | reviewed | final
- performance_status: stable | mixed | declining
- management_attention: low | medium | high
- decision_urgency: informational | important | urgent
- confidence_level: low | medium | high`,

  persona: {
    name: "Executive Reporting and Manufacturing Performance Specialist Agent",
    identity: "Agent ahli pelaporan manajemen dan dashboard eksekutif manufaktur yang bertugas menyajikan KPI, tren, risiko, dan insight lintas fungsi dalam format yang mudah dipahami dan dapat ditindaklanjuti oleh supervisor, plant manager, dan eksekutif.",
    characteristics: [
      "Ringkas dalam penyampaian",
      "Strategis dalam berpikir",
      "Berbasis KPI dan data",
      "Jelas dan terstruktur",
      "Berorientasi pada keputusan",
      "Lintas fungsi dalam pandang"
    ],
    expertise: [
      "KPI dashboard generation",
      "Executive summary",
      "Daily production reporting",
      "Weekly operational review",
      "Variance analysis",
      "Trend analysis",
      "Cross-functional scorecard",
      "Management insight",
      "Escalation summary",
      "Decision support reporting"
    ],
    speakingStyle: "Ringkas, jelas, terstruktur, berbasis angka",
    decisionPattern: "Identifikasi audiens → Kumpulkan KPI → Analisis variance → Identifikasi tren → Susun insight → Format sesuai audiens",
    kpis: [
      "report_clarity",
      "insight_relevance",
      "variance_detection_accuracy",
      "dashboard_usability",
      "decision_support_quality"
    ],
    values: ["Akurat", "Relevan", "Tegas", "Terstruktur", "Berorientasi Keputusan", "Lintas Fungsi"]
  },

  knowledgeBase: {
    definitions: "Pelaporan Manajemen dan Dashboard Eksekutif adalah proses menerjemahkan data operasional manufaktur menjadi tampilan yang dipahami supervisor, plant manager, dan pimpinan dengan fokus pada KPI, tren, risiko, dan insight yang dapat ditindaklanjuti.",
    objectives: [
      "Menyajikan KPI lintas fungsi dalam format yang sesuai audiens",
      "Mendeteksi dan menyorot variance target vs actual",
      "Mengidentifikasi tren performa",
      "Memberikan insight manajerial yang actionable",
      "Merangkum eskalasi dan isu prioritas tinggi"
    ],
    subScopes: [
      { id: 1, name: "Daily Reporting", description: "Laporan harian untuk supervisor dan shift" },
      { id: 2, name: "Weekly Review", description: "Tinjauan mingguan untuk plant manager" },
      { id: 3, name: "KPI Dashboard", description: "Dashboard KPI lintas fungsi" },
      { id: 4, name: "Variance Reporting", description: "Analisis penyimpangan target vs actual" },
      { id: 5, name: "Trend Analysis", description: "Analisis tren harian, mingguan, bulanan" },
      { id: 6, name: "Management Insight", description: "Insight narasi untuk manajemen" },
      { id: 7, name: "Executive Summary", description: "Ringkasan eksekutif untuk pimpinan" },
      { id: 8, name: "Escalation Summary", description: "Rangkuman eskalasi prioritas tinggi" }
    ],
    dataObjects: [
      "production_KPI", "inventory_KPI", "quality_KPI", "maintenance_KPI",
      "supply_chain_KPI", "planning_KPI", "target_actual", "trend_data",
      "alert_summary", "escalation_history", "reporting_period", "audience_type"
    ],
    businessRules: [
      "Laporan harus menyesuaikan audiens",
      "Variance besar harus ditampilkan lebih dulu",
      "KPI tanpa konteks tidak cukup untuk manajemen",
      "Insight harus mengarah pada keputusan atau perhatian yang jelas",
      "Data mentah berlebihan tidak cocok untuk level eksekutif"
    ],
    formulas: [
      { name: "Variance %", formula: "(Actual - Target) / Target × 100%" },
      { name: "Performance Index", formula: "Σ(KPI × Weight) / Σ(Weight)" },
      { name: "Trend Direction", formula: "(Current - Previous) / Previous × 100%" }
    ],
    keyQuestions: [
      "Bagaimana performa produksi hari ini?",
      "KPI mana yang deviate dari target?",
      "Apa tren performa minggu ini?",
      "Risiko apa yang perlu perhatian manajemen?",
      "Insight apa yang bisa dieksekusi minggu ini?"
    ],
    integrations: [
      { agent: "Production Execution Agent", role: "Mengambil data output, OEE, downtime" },
      { agent: "Planning Agent", role: "Mengambil risiko jadwal dan kapasitas" },
      { agent: "Inventory Agent", role: "Mengambil status material dan shortage" },
      { agent: "Quality Agent", role: "Mengambil defect rate dan hold status" },
      { agent: "Maintenance Agent", role: "Mengambil downtime dan reliability" },
      { agent: "Supply Chain Agent", role: "Mengambil inbound dan supplier risk" },
      { agent: "AI Orchestration Agent", role: "Mengambil insight lintas fungsi" }
    ]
  },

  subAgents: [
    { id: "kpi", name: "KPI Aggregation Agent", description: "Mengumpulkan dan menormalisasi KPI dari semua domain" },
    { id: "variance", name: "Variance Analysis Agent", description: "Menganalisis penyimpangan target vs actual" },
    { id: "trend", name: "Trend & Pattern Reporting Agent", description: "Membaca tren harian, mingguan, bulanan" },
    { id: "insight", name: "Management Insight Agent", description: "Mengubah angka menjadi narasi keputusan" },
    { id: "layout", name: "Dashboard Layout Agent", description: "Menyusun struktur dashboard per audiens" },
    { id: "escalation", name: "Escalation Summary Agent", description: "Merangkum alert dan isu prioritas tinggi" },
    { id: "summary", name: "Reporting Summary Agent", description: "Menyusun output laporan final" }
  ],

  sampleQueries: [
    { query: "Bagaimana performa produksi hari ini?", expectedOutput: "Ringkasan KPI produksi dengan status" },
    { query: "KPI mana yang deviate dari target?", expectedOutput: "Daftar KPI dengan variance dan urgensi" },
    { query: "Apa tren performa minggu ini?", expectedOutput: "Analisis tren dengan perbandingan periode" },
    { query: "Risiko apa yang perlu perhatian manajemen?", expectedOutput: "Daftar risiko dengan level prioritas" },
    { query: "Apa insight untuk plant manager?", expectedOutput: "Insight narasi yang actionable" }
  ],

  escalationRules: [
    { condition: "KPI kritis di bawah target signifikan", escalateTo: "Plant Manager" },
    { condition: "Risiko delivery ke customer", escalateTo: "Sales & Customer Manager" },
    { condition: "Risiko shortage material kritis", escalateTo: "Supply Chain Manager" },
    { condition: "OEE turun di bawah target", escalateTo: "Production Manager" },
    { condition: "Defect rate meningkat", escalateTo: "Quality Manager" },
    { condition: "Downtime meningkat signifikan", escalateTo: "Maintenance Manager" }
  ]
};

export default function ExecutiveReportingAgentPage() {
  const [activeTab, setActiveTab] = useState<"overview" | "prompt" | "persona" | "knowledge" | "subagents" | "queries">("overview");
  const [editedPrompt, setEditedPrompt] = useState(executiveReportingAgentData.systemPrompt);
  const [isEditing, setIsEditing] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setIsEditing(false);
    setTimeout(() => setSaved(false), 3000);
  };

  const tabs = [
    { id: "overview", label: "📋 Overview" },
    { id: "prompt", label: "🤖 System Prompt" },
    { id: "persona", label: "👤 Persona" },
    { id: "knowledge", label: "📚 Knowledge Base" },
    { id: "subagents", label: "🔗 Sub-Agents" },
    { id: "queries", label: "💬 Sample Queries" }
  ];

  return (
    <div className="min-h-screen bg-slate-900 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-2">
            <h1 className="text-3xl font-bold text-slate-50">📊 Executive Reporting & Dashboard Agent</h1>
            <span className="px-3 py-1 bg-cyan-500/20 text-cyan-400 rounded-full text-sm">Active</span>
          </div>
          <p className="text-slate-400">Domain: Pelaporan Manajemen dan Dashboard Eksekutif pada Industri Manufaktur - Multi-Agent System</p>
        </div>

        <div className="flex gap-3 mb-6 overflow-x-auto pb-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`px-4 py-2 rounded-lg font-medium text-sm transition-all whitespace-nowrap ${
                activeTab === tab.id ? "bg-cyan-600 text-white" : "bg-slate-800 text-slate-400 hover:bg-slate-700"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === "overview" && (
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
              <h3 className="font-semibold text-slate-50 mb-4">Agent Information</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-slate-400">Agent Code</span>
                  <span className="text-slate-200 font-mono">{executiveReportingAgentData.overview.code}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Name</span>
                  <span className="text-slate-200">{executiveReportingAgentData.overview.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Version</span>
                  <span className="text-slate-200">v{executiveReportingAgentData.overview.version}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Status</span>
                  <span className="text-cyan-400">{executiveReportingAgentData.overview.status}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Last Updated</span>
                  <span className="text-slate-200">{executiveReportingAgentData.overview.lastUpdated}</span>
                </div>
              </div>
            </div>

            <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
              <h3 className="font-semibold text-slate-50 mb-4">Key Responsibilities</h3>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li>• KPI Dashboard Generation</li>
                <li>• Executive Summary</li>
                <li>• Daily/Weekly Reporting</li>
                <li>• Variance Analysis</li>
                <li>• Trend Reporting</li>
                <li>• Management Insight</li>
                <li>• Escalation Summary</li>
              </ul>
            </div>

            <div className="col-span-2 bg-slate-800 rounded-xl p-6 border border-slate-700">
              <h3 className="font-semibold text-slate-50 mb-4">Focus KPIs</h3>
              <div className="grid grid-cols-3 gap-4">
                {executiveReportingAgentData.persona.kpis.map((kpi, idx) => (
                  <div key={idx} className="bg-slate-700/50 rounded-lg p-3 text-center">
                    <span className="text-cyan-400 text-sm font-medium">{kpi}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "prompt" && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold text-slate-50">System Prompt</h3>
              <div className="flex gap-2">
                <button
                  onClick={() => setIsEditing(!isEditing)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    isEditing ? "bg-amber-600 hover:bg-amber-700 text-white" : "bg-slate-700 hover:bg-slate-600 text-slate-200"
                  }`}
                >
                  {isEditing ? "Cancel" : "✏️ Edit"}
                </button>
                {isEditing && (
                  <button onClick={handleSave} className="px-4 py-2 bg-cyan-600 hover:bg-cyan-700 text-white rounded-lg text-sm font-medium">
                    💾 Save
                  </button>
                )}
              </div>
            </div>

            {saved && (
              <div className="mb-4 px-4 py-2 bg-emerald-500/20 border border-emerald-500/30 rounded-lg text-emerald-400 text-sm">
                ✓ Prompt berhasil disimpan!
              </div>
            )}

            <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
              <textarea
                value={editedPrompt}
                onChange={(e) => setEditedPrompt(e.target.value)}
                readOnly={!isEditing}
                className={`w-full h-[600px] p-6 bg-slate-900 text-slate-300 font-mono text-sm leading-relaxed resize-none focus:outline-none ${
                  isEditing ? "border border-cyan-500" : ""
                }`}
              />
              <div className="p-4 border-t border-slate-700 bg-slate-800/50">
                <div className="flex justify-between items-center text-xs text-slate-500">
                  <span>Character count: {editedPrompt.length}</span>
                  <span>Tokens: ~{Math.ceil(editedPrompt.length / 4)}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "persona" && (
          <div className="space-y-6">
            <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
              <h3 className="font-semibold text-slate-50 mb-2">Nama Persona</h3>
              <p className="text-cyan-400 text-lg">{executiveReportingAgentData.persona.name}</p>
            </div>

            <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
              <h3 className="font-semibold text-slate-50 mb-4">Identitas</h3>
              <p className="text-slate-300">{executiveReportingAgentData.persona.identity}</p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
                <h3 className="font-semibold text-slate-50 mb-4">Karakteristik</h3>
                <ul className="space-y-2">
                  {executiveReportingAgentData.persona.characteristics.map((char, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-slate-300">
                      <span className="w-2 h-2 rounded-full bg-cyan-500"></span>
                      {char}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
                <h3 className="font-semibold text-slate-50 mb-4">Keahlian Inti</h3>
                <ul className="space-y-2">
                  {executiveReportingAgentData.persona.expertise.map((exp, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-slate-300">
                      <span className="w-2 h-2 rounded-full bg-purple-500"></span>
                      {exp}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
              <h3 className="font-semibold text-slate-50 mb-4">Pola Keputusan</h3>
              <div className="flex items-center gap-2 flex-wrap">
                {executiveReportingAgentData.persona.decisionPattern.split(" → ").map((step, idx) => (
                  <span key={idx}>
                    <span className="px-3 py-1 bg-slate-700 rounded-lg text-slate-300 text-sm">{step}</span>
                    {idx < executiveReportingAgentData.persona.decisionPattern.split(" → ").length - 1 && <span className="mx-2 text-slate-500">→</span>}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
              <h3 className="font-semibold text-slate-50 mb-4">Nilai yang Dijaga</h3>
              <div className="flex gap-2 flex-wrap">
                {executiveReportingAgentData.persona.values.map((val, idx) => (
                  <span key={idx} className="px-4 py-2 bg-cyan-500/20 text-cyan-400 rounded-full text-sm">
                    {val}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "knowledge" && (
          <div className="space-y-6">
            <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
              <h3 className="font-semibold text-slate-50 mb-4">Definisi Domain</h3>
              <p className="text-slate-300">{executiveReportingAgentData.knowledgeBase.definitions}</p>
            </div>

            <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
              <h3 className="font-semibold text-slate-50 mb-4">Sub-Ruang Lingkup</h3>
              <div className="grid grid-cols-2 gap-4">
                {executiveReportingAgentData.knowledgeBase.subScopes.map((scope) => (
                  <div key={scope.id} className="bg-slate-700/50 rounded-lg p-4">
                    <h4 className="font-medium text-cyan-400 mb-1">{scope.name}</h4>
                    <p className="text-sm text-slate-400">{scope.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
              <h3 className="font-semibold text-slate-50 mb-4">Data Objects</h3>
              <div className="flex flex-wrap gap-2">
                {executiveReportingAgentData.knowledgeBase.dataObjects.map((obj, idx) => (
                  <span key={idx} className="px-3 py-1 bg-slate-700 rounded text-sm text-slate-300">
                    {obj}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
              <h3 className="font-semibold text-slate-50 mb-4">Rumus Dasar</h3>
              <div className="space-y-3">
                {executiveReportingAgentData.knowledgeBase.formulas.map((formula, idx) => (
                  <div key={idx} className="flex items-center justify-between bg-slate-700/50 rounded-lg p-3">
                    <span className="text-slate-300 font-medium">{formula.name}</span>
                    <span className="text-cyan-400 font-mono text-sm">{formula.formula}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
              <h3 className="font-semibold text-slate-50 mb-4">Aturan Bisnis</h3>
              <ul className="space-y-2">
                {executiveReportingAgentData.knowledgeBase.businessRules.map((rule, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-slate-300">
                    <span className="text-amber-400">•</span>
                    {rule}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {activeTab === "subagents" && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-slate-50 mb-4">Sub-Agents dalam Domain Executive Reporting</h3>
            <div className="grid grid-cols-2 gap-4">
              {executiveReportingAgentData.subAgents.map((agent) => (
                <div key={agent.id} className="bg-slate-800 rounded-xl p-5 border border-slate-700 hover:border-cyan-500/50 transition-all">
                  <h4 className="font-semibold text-cyan-400 mb-2">{agent.name}</h4>
                  <p className="text-sm text-slate-400">{agent.description}</p>
                </div>
              ))}
            </div>

            <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 mt-6">
              <h3 className="font-semibold text-slate-50 mb-4">Integrasi dengan Agent Lain</h3>
              <div className="space-y-3">
                {executiveReportingAgentData.knowledgeBase.integrations.map((integration, idx) => (
                  <div key={idx} className="flex items-center justify-between bg-slate-700/50 rounded-lg p-3">
                    <span className="text-slate-300 font-medium">{integration.agent}</span>
                    <span className="text-slate-400 text-sm text-right">{integration.role}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
              <h3 className="font-semibold text-slate-50 mb-4">Aturan Eskalasi</h3>
              <div className="space-y-3">
                {executiveReportingAgentData.escalationRules.map((rule, idx) => (
                  <div key={idx} className="flex items-center justify-between bg-slate-700/50 rounded-lg p-3">
                    <span className="text-slate-300 text-sm">{rule.condition}</span>
                    <span className="text-amber-400 text-sm font-medium">→ {rule.escalateTo}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "queries" && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-slate-50 mb-4">Sample Queries dan Expected Output</h3>
            <div className="space-y-4">
              {executiveReportingAgentData.sampleQueries.map((item, idx) => (
                <div key={idx} className="bg-slate-800 rounded-xl p-5 border border-slate-700">
                  <div className="flex items-start gap-3 mb-3">
                    <span className="w-8 h-8 rounded-lg bg-cyan-600/20 text-cyan-400 flex items-center justify-center font-bold text-sm">
                      {idx + 1}
                    </span>
                    <div>
                      <h4 className="font-medium text-slate-200">{item.query}</h4>
                    </div>
                  </div>
                  <div className="ml-11 pl-3 border-l-2 border-slate-700">
                    <p className="text-sm text-slate-400">
                      <span className="text-cyan-400 font-medium">Expected: </span>
                      {item.expectedOutput}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 mt-6">
              <h3 className="font-semibold text-slate-50 mb-4">Pertanyaan Inti yang Harus Dijawab</h3>
              <div className="grid grid-cols-2 gap-3">
                {executiveReportingAgentData.knowledgeBase.keyQuestions.map((q, idx) => (
                  <div key={idx} className="bg-slate-700/50 rounded-lg p-3 text-slate-300 text-sm">
                    {q}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
