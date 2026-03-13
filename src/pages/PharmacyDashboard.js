import { useState } from "react";
import { motion } from "framer-motion";
import { Scan, Package, LogOut } from "lucide-react";

export default function pharmacyDashboard() {
    
  const [batches, setBatches] = useState([
    {
      id: "BT-001",
      name: "Painkiller A",
      units: 500,
      status: "Active",
      lastScanLocation: "Mumbai",
      scanCount: 1,
    },
    {
      id: "BT-002",
      name: "Vitamin B",
      units: 200,
      status: "Quarantined",
      lastScanLocation: "Delhi",
      scanCount: 3,
    },
  ]);

  const [searchTerm, setSearchTerm] = useState("");

  const filteredBatches = batches.filter(
    (b) =>
      b.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const scanBatch = (batchId) => {
    setBatches((prev) =>
      prev.map((b) =>
        b.id === batchId
          ? {
              ...b,
              scanCount: b.scanCount + 1,
              lastScanLocation: "Current Location", // simulate scan
              status:
                b.scanCount + 1 > 5 ? "Suspicious" : b.status, // multi-scan logic
            }
          : b
      )
    );
  };

  return (
    <div className="min-h-screen flex overflow-hidden bg-gradient-to-br from-[#020617] via-[#0f172a] to-[#020617] text-white">
      {/* Sidebar */}
      <aside className="w-64 bg-black/40 backdrop-blur-xl border-r border-white/10 flex flex-col">
        <div className="p-6 font-bold text-cyan-400 text-xl">PharmaTrust Pharmacy</div>
        <nav className="flex-1 px-4 mt-4 space-y-4">
          <button className="flex items-center gap-3 px-4 py-2 rounded-xl hover:bg-white/10 w-full transition">
            <Package />
            <span>My Batches</span>
          </button>
          <button className="flex items-center gap-3 px-4 py-2 rounded-xl hover:bg-white/10 w-full transition">
            <Scan />
            <span>Scan Batch</span>
          </button>
          <button className="flex items-center gap-3 px-4 py-2 rounded-xl hover:bg-red-600 w-full transition mt-auto">
            <LogOut />
            <span>Logout</span>
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10 overflow-y-auto">
        <h1 className="text-3xl font-bold mb-6">Pharmacy Dashboard</h1>

        {/* Search */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="Search batch ID or name..."
            className="bg-gray-800/70 text-white px-5 py-3 rounded-xl border border-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-400 w-full md:w-1/3"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Batch Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white/5 border border-white/10 rounded-2xl">
            <thead>
              <tr className="text-left text-gray-300">
                <th className="px-6 py-3">Batch ID</th>
                <th className="px-6 py-3">Name</th>
                <th className="px-6 py-3">Units</th>
                <th className="px-6 py-3">Scan Count</th>
                <th className="px-6 py-3">Last Scan Location</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredBatches.map((b) => (
                <tr key={b.id} className="border-t border-white/10 text-gray-200">
                  <td className="px-6 py-3">{b.id}</td>
                  <td className="px-6 py-3">{b.name}</td>
                  <td className="px-6 py-3">{b.units}</td>
                  <td className="px-6 py-3">{b.scanCount}</td>
                  <td className="px-6 py-3">{b.lastScanLocation}</td>
                  <td
                    className={`px-6 py-3 font-bold ${
                      b.status === "Active"
                        ? "text-green-400"
                        : b.status === "Quarantined"
                        ? "text-yellow-400"
                        : "text-red-500"
                    }`}
                  >
                    {b.status}
                  </td>
                  <td className="px-6 py-3">
                    <button
                      className="px-3 py-1 bg-cyan-500 rounded-lg hover:bg-cyan-400 transition"
                      onClick={() => scanBatch(b.id)}
                    >
                      Scan
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* AI Insights Section */}
        <section className="mt-10 grid md:grid-cols-2 gap-6">
          <motion.div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-lg">
            <h3 className="text-xl font-semibold text-cyan-400 mb-2">Suspicious Batches</h3>
            <ul className="text-gray-300">
              {batches
                .filter((b) => b.status === "Suspicious")
                .map((b) => (
                  <li key={b.id}>
                    {b.name} ({b.id}) – Scan Count: {b.scanCount}
                  </li>
                ))}
              {batches.filter((b) => b.status === "Suspicious").length === 0 && <li>All clear</li>}
            </ul>
          </motion.div>
          <motion.div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-lg">
            <h3 className="text-xl font-semibold text-cyan-400 mb-2">Clone Alerts</h3>
            <ul className="text-gray-300">
              {batches
                .filter((b) => b.status === "Suspicious" && b.scanCount > 5)
                .map((b) => (
                  <li key={b.id}>{b.name} ({b.id}) – Possible Clone Detected</li>
                ))}
              {batches.filter((b) => b.status === "Suspicious" && b.scanCount > 5).length === 0 && <li>All clear</li>}
            </ul>
          </motion.div>
        </section>
      </main>

      {/* Floating Particles */}
      {[...Array(15)].map((_, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-cyan-500/20 animate-float"
          style={{
            width: `${20 + Math.random() * 80}px`,
            height: `${20 + Math.random() * 80}px`,
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 10}s`,
          }}
        />
      ))}

      <style jsx>{`
        @keyframes float {
          0% { transform: translateY(0px) translateX(0px); opacity:0.3; }
          50% { transform: translateY(-30px) translateX(15px); opacity:0.6; }
          100% { transform: translateY(0px) translateX(0px); opacity:0.3; }
        }
        .animate-float {
          animation: float 15s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}