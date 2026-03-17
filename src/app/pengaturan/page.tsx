export default function PengaturanPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-50">Pengaturan</h1>
        <p className="text-slate-400">Konfigurasi sistem ManufactureOS</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <FactorySettings />
          <AgentSettings />
          <NotificationSettings />
        </div>
        <div className="space-y-6">
          <UserProfile />
          <SystemStatus />
        </div>
      </div>
    </div>
  );
}

function FactorySettings() {
  return (
    <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
      <h3 className="font-semibold text-slate-50 mb-4">Informasi Pabrik</h3>
      <div className="space-y-4">
        <div>
          <label className="block text-sm text-slate-400 mb-1">Nama Pabrik</label>
          <input
            type="text"
            defaultValue="PT Nusantara Komponen"
            className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-slate-200 focus:outline-none focus:border-teal-500"
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-slate-400 mb-1">Plant ID</label>
            <input
              type="text"
              defaultValue="PLANT-001"
              className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-slate-200 focus:outline-none focus:border-teal-500"
            />
          </div>
          <div>
            <label className="block text-sm text-slate-400 mb-1">Industri</label>
            <select className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-slate-200 focus:outline-none focus:border-teal-500">
              <option>Automotive Tier 2</option>
              <option>Automotive Tier 1</option>
              <option>General Manufacturing</option>
            </select>
          </div>
        </div>
        <div>
          <label className="block text-sm text-slate-400 mb-1">Alamat</label>
          <textarea
            rows={2}
            defaultValue="Jl. Industri Raya No. 123, Kawasan Industri Nusantara, Bekasi 17530"
            className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-slate-200 focus:outline-none focus:border-teal-500"
          />
        </div>
        <button className="px-4 py-2 bg-teal-600 hover:bg-teal-500 rounded-lg text-sm font-medium text-white transition-colors">
          Simpan Perubahan
        </button>
      </div>
    </div>
  );
}

function AgentSettings() {
  const agents = [
    { name: "Production Agent", status: true, description: "Monitoring produksi dan prediksi delay" },
    { name: "Quality Agent", status: true, description: "Tracking defect dan analisis root cause" },
    { name: "K3 Agent", status: true, description: "Monitoring keselamatan kerja" },
    { name: "Audit Agent", status: false, description: "Persiapan audit dan dokumentasi" },
  ];

  return (
    <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
      <h3 className="font-semibold text-slate-50 mb-4">Konfigurasi AI Agents</h3>
      <div className="space-y-4">
        {agents.map((agent, idx) => (
          <div key={idx} className="flex items-center justify-between p-4 bg-slate-700/30 rounded-lg">
            <div>
              <p className="font-medium text-slate-50">{agent.name}</p>
              <p className="text-xs text-slate-400">{agent.description}</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" defaultChecked={agent.status} className="sr-only peer" />
              <div className="w-11 h-6 bg-slate-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-teal-600"></div>
            </label>
          </div>
        ))}
      </div>
    </div>
  );
}

function NotificationSettings() {
  const notifications = [
    { name: "Email Alerts", description: "Terima notifikasi via email", enabled: true },
    { name: "Production Alerts", description: "Notifikasi delay dan masalah produksi", enabled: true },
    { name: "Quality Alerts", description: "Notifikasi defect dan quality issues", enabled: true },
    { name: "K3 Alerts", description: "Notifikasi insiden dan hazard reports", enabled: true },
    { name: "Daily Summary", description: "Ringkasan harian otomatis setiap pagi", enabled: true },
  ];

  return (
    <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
      <h3 className="font-semibold text-slate-50 mb-4">Pengaturan Notifikasi</h3>
      <div className="space-y-3">
        {notifications.map((notif, idx) => (
          <div key={idx} className="flex items-center justify-between py-2 border-b border-slate-700/50 last:border-0">
            <div>
              <p className="text-sm text-slate-50">{notif.name}</p>
              <p className="text-xs text-slate-400">{notif.description}</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" defaultChecked={notif.enabled} className="sr-only peer" />
              <div className="w-11 h-6 bg-slate-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-teal-600"></div>
            </label>
          </div>
        ))}
      </div>
    </div>
  );
}

function UserProfile() {
  return (
    <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
      <h3 className="font-semibold text-slate-50 mb-4">Profil Pengguna</h3>
      <div className="text-center mb-4">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-teal-500 to-emerald-500 flex items-center justify-center text-white text-2xl font-bold mx-auto mb-3">
          AS
        </div>
        <h4 className="font-semibold text-slate-50">Ahmad Susanto</h4>
        <p className="text-sm text-slate-400">Production Manager</p>
      </div>
      <div className="space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-slate-400">Email</span>
          <span className="text-slate-200">ahmad.s@nusantara.co.id</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-slate-400">Department</span>
          <span className="text-slate-200">Production</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-slate-400">Role</span>
          <span className="text-slate-200">Admin</span>
        </div>
      </div>
      <button className="w-full mt-4 px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-sm font-medium text-slate-200 transition-colors">
        Edit Profil
      </button>
    </div>
  );
}

function SystemStatus() {
  const systems = [
    { name: "API Server", status: "online", latency: "45ms" },
    { name: "AI Orchestrator", status: "online", latency: "120ms" },
    { name: "Database", status: "online", latency: "23ms" },
    { name: "Backup System", status: "online", latency: "-" },
  ];

  return (
    <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
      <h3 className="font-semibold text-slate-50 mb-4">Status Sistem</h3>
      <div className="space-y-3">
        {systems.map((system, idx) => (
          <div key={idx} className="flex items-center justify-between p-3 bg-slate-700/30 rounded-lg">
            <div className="flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${system.status === "online" ? "bg-emerald-500" : "bg-red-500"}`}></span>
              <span className="text-sm text-slate-300">{system.name}</span>
            </div>
            <span className="text-xs text-slate-400">{system.latency}</span>
          </div>
        ))}
      </div>
      <div className="mt-4 pt-4 border-t border-slate-700">
        <div className="flex justify-between text-sm">
          <span className="text-slate-400">Version</span>
          <span className="text-slate-200">v1.0.0</span>
        </div>
        <div className="flex justify-between text-sm mt-2">
          <span className="text-slate-400">Last Updated</span>
          <span className="text-slate-200">17 Mar 2026</span>
        </div>
      </div>
    </div>
  );
}
