export default function KualitasPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-50">Kualitas</h1>
          <p className="text-slate-400">Kontrol kualitas sesuai standar Toyota SQAM</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="px-4 py-2 bg-teal-600 hover:bg-teal-500 rounded-lg text-sm font-medium text-white transition-colors">
            Inspection Baru
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <SQAMGradeCard />
        <DefectRateCard />
        <PPMCard />
        <InspectionCard />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ParetoChart />
        <DefectList />
      </div>

      <SQAMCompliance />
    </div>
  );
}

function SQAMGradeCard() {
  return (
    <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-slate-400">SQAM Grade</p>
        <span className="text-xs text-slate-500">Toyota Standard</span>
      </div>
      <div className="flex items-center justify-center mb-4">
        <div className="w-20 h-20 rounded-full bg-emerald-500/20 border-4 border-emerald-500 flex items-center justify-center">
          <span className="text-3xl font-bold text-emerald-400">A</span>
        </div>
      </div>
      <div className="text-center">
        <p className="text-sm text-slate-300">Defect Rate &lt; 0.1%</p>
        <p className="text-xs text-emerald-400 mt-1">✓ Memenuhi standar</p>
      </div>
    </div>
  );
}

function DefectRateCard() {
  return (
    <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
      <p className="text-sm text-slate-400 mb-2">Defect Rate</p>
      <div className="flex items-baseline gap-2 mb-2">
        <span className="text-3xl font-bold text-emerald-400">0.08</span>
        <span className="text-slate-400">%</span>
      </div>
      <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
        <div className="h-full bg-emerald-500 rounded-full" style={{ width: "8%" }}></div>
      </div>
      <p className="text-xs text-slate-400 mt-2">Target: &lt; 0.1% (SQAM)</p>
    </div>
  );
}

function PPMCard() {
  return (
    <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
      <p className="text-sm text-slate-400 mb-2">PPM (Parts Per Million)</p>
      <div className="flex items-baseline gap-2 mb-2">
        <span className="text-3xl font-bold text-slate-50">800</span>
        <span className="text-slate-400">PPM</span>
      </div>
      <p className="text-xs text-slate-400 mt-4">Target: &lt; 1000 PPM</p>
    </div>
  );
}

function InspectionCard() {
  return (
    <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
      <p className="text-sm text-slate-400 mb-2">Total Inspection</p>
      <div className="flex items-baseline gap-2 mb-2">
        <span className="text-3xl font-bold text-slate-50">2,450</span>
        <span className="text-slate-400">unit</span>
      </div>
      <div className="flex justify-between text-xs text-slate-400 mt-4">
        <span>Pass: 2,448</span>
        <span className="text-amber-400">Fail: 2</span>
      </div>
    </div>
  );
}

function ParetoChart() {
  const defects = [
    { category: "Surface Scratch", count: 8, percentage: 40 },
    { category: "Dimensional", count: 6, percentage: 30 },
    { category: "Assembly", count: 3, percentage: 15 },
    { category: "Material", count: 2, percentage: 10 },
    { category: "Others", count: 1, percentage: 5 },
  ];

  const colors = ["bg-amber-500", "bg-blue-500", "bg-purple-500", "bg-teal-500", "bg-slate-500"];

  return (
    <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
      <h3 className="font-semibold text-slate-50 mb-4">Pareto Analysis - Defect Categories</h3>
      <div className="space-y-3">
        {defects.map((defect, idx) => (
          <div key={idx}>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-slate-300">{defect.category}</span>
              <span className="text-slate-400">{defect.count} ({defect.percentage}%)</span>
            </div>
            <div className="h-6 bg-slate-700 rounded overflow-hidden flex">
              <div
                className={`${colors[idx]} h-full`}
                style={{ width: `${defect.percentage}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
      <p className="text-xs text-slate-400 mt-4">
        * 80% defect berasal dari 3 kategori utama (Surface, Dimensional, Assembly)
      </p>
    </div>
  );
}

function DefectList() {
  const defects = [
    { id: "DEF-2026-001", line: "Line 1", category: "Surface Scratch", cause: "Fixture wear", status: "Open", date: "17 Mar" },
    { id: "DEF-2026-002", line: "Line 1", category: "Surface Scratch", cause: "Tooling damage", status: "Open", date: "17 Mar" },
    { id: "DEF-2026-003", line: "Line 3", category: "Dimensional", cause: "Machine calibration", status: "In Progress", date: "16 Mar" },
    { id: "DEF-2026-004", line: "Line 2", category: "Assembly", cause: "Operator error", status: "Closed", date: "15 Mar" },
    { id: "DEF-2026-005", line: "Line 1", category: "Material", cause: "Raw material defect", status: "Closed", date: "14 Mar" },
  ];

  return (
    <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-slate-50">Daftar Defect</h3>
        <select className="bg-slate-700 border border-slate-600 rounded-lg px-3 py-1.5 text-sm text-slate-200">
          <option>Semua Status</option>
          <option>Open</option>
          <option>In Progress</option>
          <option>Closed</option>
        </select>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-slate-400 border-b border-slate-700">
              <th className="pb-2 font-medium">ID</th>
              <th className="pb-2 font-medium">Line</th>
              <th className="pb-2 font-medium">Kategori</th>
              <th className="pb-2 font-medium">Penyebab</th>
              <th className="pb-2 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="text-slate-300">
            {defects.map((defect) => (
              <tr key={defect.id} className="border-b border-slate-700/50">
                <td className="py-3 font-mono text-xs">{defect.id}</td>
                <td className="py-3">{defect.line}</td>
                <td className="py-3">{defect.category}</td>
                <td className="py-3 text-slate-400">{defect.cause}</td>
                <td className="py-3">
                  <span className={`px-2 py-0.5 rounded text-xs ${
                    defect.status === "Open" ? "bg-amber-500/20 text-amber-400" :
                    defect.status === "In Progress" ? "bg-blue-500/20 text-blue-400" :
                    "bg-emerald-500/20 text-emerald-400"
                  }`}>
                    {defect.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function SQAMCompliance() {
  const criteria = [
    { name: "Incoming Inspection", status: "compliant", score: 95 },
    { name: "Process Inspection", status: "compliant", score: 92 },
    { name: "Final Inspection", status: "compliant", score: 98 },
    { name: "SPC Implementation", status: "partial", score: 75 },
    { name: "5S Workplace", status: "compliant", score: 88 },
    { name: "Documentation", status: "partial", score: 70 },
  ];

  return (
    <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-semibold text-slate-50">Toyota SQAM Compliance Check</h3>
          <p className="text-sm text-slate-400">Kriteria kepatuhan standar Toyota</p>
        </div>
        <button className="px-4 py-2 bg-teal-600 hover:bg-teal-500 rounded-lg text-sm font-medium text-white transition-colors">
          Generate Report
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {criteria.map((item, idx) => (
          <div key={idx} className="p-4 bg-slate-700/30 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-slate-300">{item.name}</span>
              <span className={`px-2 py-0.5 rounded text-xs ${
                item.status === "compliant" ? "bg-emerald-500/20 text-emerald-400" : "bg-amber-500/20 text-amber-400"
              }`}>
                {item.status === "compliant" ? "Compliant" : "Partial"}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex-1 h-2 bg-slate-600 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full ${item.score >= 90 ? "bg-emerald-500" : "bg-amber-500"}`}
                  style={{ width: `${item.score}%` }}
                ></div>
              </div>
              <span className="text-sm font-medium text-slate-300">{item.score}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
