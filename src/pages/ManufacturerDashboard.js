// ManufacturerDashboard.jsx
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Shield,
  Cpu,
  Activity,
  LogOut,
  Package,
  PlusCircle,
  AlertTriangle,
} from "lucide-react";

export default function ManufacturerDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [batchModalOpen, setBatchModalOpen] = useState(false);
  const [batches, setBatches] = useState([
    {
      id: "BT-001",
      name: "Painkiller A",
      units: 10000,
      status: "Active",
      prodHeadSigned: false,
      qcSigned: false,
      scanCount: 0,
      lastScanLocation: "Delhi",
    },
    {
      id: "BT-002",
      name: "Vitamin B",
      units: 5000,
      status: "Quarantined",
      prodHeadSigned: true,
      qcSigned: false,
      scanCount: 2,
      lastScanLocation: "Mumbai",
    },
    {
      id: "BT-003",
      name: "Antibiotic C",
      units: 15000,
      status: "Killed",
      prodHeadSigned: true,
      qcSigned: true,
      scanCount: 5,
      lastScanLocation: "Bangalore",
    },
  ]);

  const [newBatch, setNewBatch] = useState({
    name: "",
    units: "",
    labReport: null,
  });

  // Multi-Sig signing
  const signBatch = (batchId, role) => {
    setBatches((prev) =>
      prev.map((b) =>
        b.id === batchId
          ? { ...b, [role === "productionHead" ? "prodHeadSigned" : "qcSigned"]: true }
          : b
      )
    );
  };

  const quarantineBatch = (batchId) => {
    setBatches((prev) =>
      prev.map((b) => (b.id === batchId ? { ...b, status: "Quarantined" } : b))
    );
  };

  const killBatch = (batchId) => {
    setBatches((prev) =>
      prev.map((b) => (b.id === batchId ? { ...b, status: "Killed" } : b))
    );
  };

  // Create new batch
  const createBatch = (e) => {
    e.preventDefault();
    if (!newBatch.name || !newBatch.units) return alert("Enter batch name and units");

    const id = `BT-${(batches.length + 1).toString().padStart(3, "0")}`;
    setBatches((prev) => [
      ...prev,
      {
        id,
        name: newBatch.name,
        units: Number(newBatch.units),
        status: "Active",
        prodHeadSigned: false,
        qcSigned: false,
        scanCount: 0,
        lastScanLocation: "-",
        labReport: newBatch.labReport,
      },
    ]);
    setNewBatch({ name: "", units: "", labReport: null });
    setBatchModalOpen(false);
  };

  return (
    <div className="min-h-screen flex overflow-hidden relative bg-gradient-to-br from-[#0f172a] via-[#020617] to-[#020617] text-white">
      {/* Sidebar */}
      <aside
        className={`${
          sidebarOpen ? "w-64" : "w-20"
        } bg-black/40 backdrop-blur-xl border-r border-white/10 transition-all duration-300 flex flex-col`}
      >
        <div className="flex items-center justify-between p-6">
          <h1 className={`text-cyan-400 font-bold text-xl ${sidebarOpen ? "block" : "hidden"}`}>
            PharmaTrust AI
          </h1>
          <button className="text-gray-300 md:hidden" onClick={() => setSidebarOpen(!sidebarOpen)}>
            {sidebarOpen ? "✖" : "☰"}
          </button>
        </div>
        <nav className="flex-1 px-4 mt-4 space-y-4">
          <button
            className="flex items-center gap-3 px-4 py-2 rounded-xl hover:bg-white/10 w-full transition"
            onClick={() => setBatchModalOpen(true)}
          >
            <PlusCircle />
            {sidebarOpen && <span>Create Batch</span>}
          </button>
          <button className="flex items-center gap-3 px-4 py-2 rounded-xl hover:bg-white/10 w-full transition">
            <Cpu />
            {sidebarOpen && <span>AI Sentinel</span>}
          </button>
          <button className="flex items-center gap-3 px-4 py-2 rounded-xl hover:bg-red-600 w-full transition mt-auto">
            <LogOut />
            {sidebarOpen && <span>Logout</span>}
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10 overflow-y-auto">
        <h1 className="text-4xl font-bold mb-6">Manufacturer Dashboard</h1>

        {/* Batches Table */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4">Batches Overview</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full bg-white/5 border border-white/10 rounded-2xl">
              <thead>
                <tr className="text-left text-gray-300">
                  <th className="px-6 py-3">Batch ID</th>
                  <th className="px-6 py-3">Name</th>
                  <th className="px-6 py-3">Units</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3">Prod Head</th>
                  <th className="px-6 py-3">QC</th>
                  <th className="px-6 py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {batches.map((b) => (
                  <tr key={b.id} className="border-t border-white/10 text-gray-200">
                    <td className="px-6 py-3">{b.id}</td>
                    <td className="px-6 py-3">{b.name}</td>
                    <td className="px-6 py-3">{b.units}</td>
                    <td className="px-6 py-3">{b.status}</td>
                    <td className="px-6 py-3">
                      {b.prodHeadSigned ? (
                        "Signed"
                      ) : (
                        <button
                          className="px-3 py-1 bg-cyan-500 rounded-lg"
                          onClick={() => signBatch(b.id, "productionHead")}
                        >
                          Sign
                        </button>
                      )}
                    </td>
                    <td className="px-6 py-3">
                      {b.qcSigned ? (
                        "Signed"
                      ) : (
                        <button
                          className="px-3 py-1 bg-blue-500 rounded-lg"
                          onClick={() => signBatch(b.id, "qualityChecker")}
                        >
                          Sign
                        </button>
                      )}
                    </td>
                    <td className="px-6 py-3 flex gap-2">
                      <button
                        className="px-3 py-1 bg-red-600 rounded-lg"
                        onClick={() => killBatch(b.id)}
                      >
                        Kill
                      </button>
                      <button
                        className="px-3 py-1 bg-yellow-500 rounded-lg"
                        onClick={() => quarantineBatch(b.id)}
                      >
                        Quarantine
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* AI Sentinel / Alerts */}
        <section>
          <h2 className="text-2xl font-bold mb-4">AI Sentinel & Alerts</h2>
          <div className="grid md:grid-cols-2 gap-6">
            // Inside batches.map() in the AI Sentinel section

{batches.map((b) => {
  const highRisk = b.scanCount > 5; // Predictive anomaly
  const geoAlert = b.lastScanLocation === "Unknown"; // Example geographic anomaly

  return (
    <motion.div
      key={b.id}
      className={`bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-lg flex flex-col gap-2`}
      whileHover={{ scale: 1.02 }}
    >
      <h3 className="font-semibold text-cyan-400">{b.name} Alerts</h3>
      <p>
        Scan Count: {b.scanCount} / 5{" "}
        {highRisk && <span className="text-red-500 font-bold"> [Suspicious]</span>}
      </p>
      <p>
        Last Scan Location: {b.lastScanLocation}{" "}
        {geoAlert && <AlertTriangle className="inline text-yellow-400" />}
      </p>
      <p>
        Status:{" "}
        <span
          className={`${
            b.status === "Killed"
              ? "text-red-500"
              : b.status === "Quarantined"
              ? "text-yellow-400"
              : "text-green-400"
          }`}
        >
          {b.status}
        </span>
      </p>
      <p>
        Prod Head Signed: {b.prodHeadSigned ? "✅" : "❌"}, QC Signed: {b.qcSigned ? "✅" : "❌"}
      </p>
    </motion.div>
  );
})}
          </div>
        </section>
      </main>

      {/* ---------- Batch Modal ---------- */}
      {batchModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
        >
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            className="bg-gray-800/90 backdrop-blur-xl rounded-3xl p-10 max-w-lg w-full shadow-2xl"
          >
            <h2 className="text-3xl font-bold text-cyan-400 mb-6">Create New Batch</h2>
            <form className="space-y-4" onSubmit={createBatch}>
              <input
                type="text"
                placeholder="Batch Name"
                className="w-full px-5 py-3 rounded-xl bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                value={newBatch.name}
                onChange={(e) => setNewBatch({ ...newBatch, name: e.target.value })}
                required
              />
              <input
                type="number"
                placeholder="Units"
                className="w-full px-5 py-3 rounded-xl bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                value={newBatch.units}
                onChange={(e) => setNewBatch({ ...newBatch, units: e.target.value })}
                required
              />
              <input
                type="file"
                className="w-full text-gray-200"
                onChange={(e) => setNewBatch({ ...newBatch, labReport: e.target.files[0] })}
              />
              <div className="flex justify-end gap-4 mt-4">
                <button
                  type="button"
                  onClick={() => setBatchModalOpen(false)}
                  className="px-6 py-2 rounded-xl bg-gray-600 hover:bg-gray-700 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-bold transition"
                >
                  Create
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}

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
          0% {
            transform: translateY(0px) translateX(0px);
            opacity: 0.3;
          }
          50% {
            transform: translateY(-30px) translateX(15px);
            opacity: 0.6;
          }
          100% {
            transform: translateY(0px) translateX(0px);
            opacity: 0.3;
          }
        }
        .animate-float {
          animation: float 15s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}