import { useState } from "react";
import { Link } from "react-router-dom";
import { apiConnector } from "../services/apiConnector";
import { apiurl } from "../services/api";

export default function ManufacturerSignup() {
  const [formData, setFormData] = useState({
    companyName: "",
    companyEmail: "",
    licenseNumber: "",
    gstNumber: "",
    factoryAddress: "",
    password: "",
    image: "",
  });

  const [certificateFile, setCertificateFile] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleCertificateChange = (e) => {
    setCertificateFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!certificateFile) {
      alert("Please upload your certificate!");
      return;
    }

    const data = new FormData();
    Object.keys(formData).forEach((key) => data.append(key, formData[key]));
    data.append("certificate", certificateFile);

    try {
      const res = await apiConnector("POST",apiurl.MANUFACTURERSIGNUP_URL, data);
      
      alert(res.message || "Signup successful!");
    } catch (err) {
      console.error(err);
      alert("Error during signup!");
    }
  };

  return (
    <div className="min-h-screen relative bg-gradient-to-br from-[#0f172a] via-[#020617] to-[#020617] flex items-center justify-center overflow-hidden text-white">
      
      {/* Floating particles in the background */}
      {[...Array(20)].map((_, i) => (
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

      {/* Signup Card */}
      <div className="relative z-10 w-full max-w-3xl p-12 bg-white/5 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/10">
        <h1 className="text-5xl font-bold text-cyan-400 mb-10 text-center">
          Manufacturer Signup
        </h1>

        <form className="space-y-6" onSubmit={handleSubmit}>
          {[
            { label: "Company Name", name: "companyName", type: "text" },
            { label: "Company Email", name: "companyEmail", type: "email" },
            { label: "License Number", name: "licenseNumber", type: "text" },
            { label: "GST Number", name: "gstNumber", type: "text" },
            { label: "Factory Address", name: "factoryAddress", type: "textarea" },
            { label: "Image URL", name: "image", type: "text" },
            { label: "Password", name: "password", type: "password" },
          ].map((field) => (
            <div key={field.name} className="flex flex-col">
              <label className="mb-2 font-semibold text-gray-300">{field.label}</label>
              {field.type === "textarea" ? (
                <textarea
                  name={field.name}
                  value={formData[field.name]}
                  onChange={handleChange}
                  rows={3}
                  required
                  placeholder={`Enter ${field.label}`}
                  className="bg-white/10 text-white px-5 py-3 rounded-xl border border-white/20 focus:outline-none focus:ring-2 focus:ring-cyan-400 placeholder-gray-400 transition duration-300"
                />
              ) : (
                <input
                  type={field.type}
                  name={field.name}
                  value={formData[field.name]}
                  onChange={handleChange}
                  required
                  placeholder={`Enter ${field.label}`}
                  className="bg-white/10 text-white px-5 py-3 rounded-xl border border-white/20 focus:outline-none focus:ring-2 focus:ring-cyan-400 placeholder-gray-400 transition duration-300"
                />
              )}
            </div>
          ))}

          {/* Certificate Upload */}
          <div className="flex flex-col">
            <label className="mb-2 font-semibold text-gray-300">
              Upload X.509 Certificate
            </label>
            <input
              type="file"
              accept=".pem,.crt,.cer"
              onChange={handleCertificateChange}
              required
              className="bg-white/10 text-white px-5 py-3 rounded-xl border border-white/20 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            />
          </div>

          <button
            type="submit"
            className="w-full py-4 mt-4 bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-500 rounded-xl font-bold text-black text-lg shadow-lg hover:shadow-2xl transition-all duration-500"
          >
            Signup
          </button>
        </form>

        <p className="mt-6 text-center text-gray-400">
          Already registered?{" "}
          <Link to="/login" className="text-cyan-400 hover:underline">
            Login
          </Link>
        </p>
      </div>

      {/* Floating animation styles */}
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