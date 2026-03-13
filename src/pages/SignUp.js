import { useState } from "react";
import Navbar from "../components/common/Navbar";
import { motion } from "framer-motion";
import { apiurl } from "../services/api";
import { apiConnector } from "../services/apiConnector";
import { useNavigate } from "react-router-dom";

export default function SignupPage() {
  const navigate = useNavigate();

  const sendOTP = async () => {
    try {
      await apiConnector("POST", apiurl.SENDOTP_URL, {
        email: manufacturerFormData.email,
      });
      alert("OTP sent succssfully");
    } catch (error) {
      if (error.response) {
        alert(error.response.data.message);
      } else if (error.request) {
        alert("Server not responding");
      } else {
        console.log(error.message);
      }
    }
  };

  const [manufacturerFormData, setManufacturerFormData] = useState({
    companyName: "",
    email: "",
    licenseNumber: "",
    gstNumber: "",
    factoryAddress: "",
    certificateUrl: "",
    image: "",
    password: "",
  });

  const [role, setRole] = useState("");

  const changeHandler = () => {};

  const manufacturerChangeHandler = (e) => {
    const { name, value, files } = e.target;

    setManufacturerFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    const formData = new FormData();

    Object.keys(manufacturerFormData).forEach((key) => {
      formData.append(key, manufacturerFormData[key]);
    });

    try {
      const response = await apiConnector(
        "POST",
        apiurl.MANUFACTURERSIGNUP_URL,
        formData,
      );

      console.log("Signup success:", response.data);
      alert("Signup successful");
      navigate("/login");
    } catch (error) {
      if (error.response) {
        alert(error.response.data.message);
      } else if (error.request) {
        alert("Server not responding");
      } else {
        console.log(error.message);
      }
    }
  };

  return (
    <div
      className="min-h-screen overflow-x-hidden text-white
bg-gradient-to-br from-[#0f172a] via-[#020617] to-[#020617]"
    >
      <Navbar />

      <section className="pt-40 pb-20 flex flex-col items-center px-6">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-6xl font-bold bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-400 text-transparent bg-clip-text"
        >
          Create Account
        </motion.h1>

        <p className="mt-6 text-gray-400 text-lg">
          Select your role to continue registration
        </p>

        {/* ROLE BUTTONS */}

        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">
          <button
            onClick={() => setRole("manufacturer")}
            className="px-8 py-4 bg-white/5 border border-white/10 rounded-xl hover:bg-cyan-500 hover:text-black transition"
          >
            Manufacturer
          </button>

          <button
            onClick={() => setRole("distributor")}
            className="px-8 py-4 bg-white/5 border border-white/10 rounded-xl hover:bg-cyan-500 hover:text-black transition"
          >
            Distributor
          </button>

          <button
            onClick={() => setRole("pharmacy")}
            className="px-8 py-4 bg-white/5 border border-white/10 rounded-xl hover:bg-cyan-500 hover:text-black transition"
          >
            Pharmacy
          </button>

          <button
            onClick={() => setRole("patient")}
            className="px-8 py-4 bg-white/5 border border-white/10 rounded-xl hover:bg-cyan-500 hover:text-black transition"
          >
            Patient
          </button>
        </div>

        {/* FORMS */}

        <form onSubmit={submitHandler}>
          <div className="mt-16 w-full max-w-md">
            {role === "manufacturer" && (
              <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-xl">
                <h2 className="text-2xl font-semibold mb-6">
                  Manufacturer Signup
                </h2>

                <input
                  name="companyName"
                  onChange={manufacturerChangeHandler}
                  placeholder="Company Name"
                  className="w-full mb-4 p-3 bg-black/40 border border-white/10 rounded-lg"
                />

                <input
                  name="email"
                  type="email"
                  onChange={manufacturerChangeHandler}
                  placeholder="Email"
                  className="w-full mb-4 p-3 bg-black/40 border border-white/10 rounded-lg"
                />

                <input
                  name="licenseNumber"
                  onChange={manufacturerChangeHandler}
                  placeholder="License Number"
                  className="w-full mb-4 p-3 bg-black/40 border border-white/10 rounded-lg"
                />

                <input
                  name="gstNumber"
                  onChange={manufacturerChangeHandler}
                  placeholder="GST Number"
                  className="w-full mb-4 p-3 bg-black/40 border border-white/10 rounded-lg"
                />

                <input
                  name="factoryAddress"
                  onChange={manufacturerChangeHandler}
                  placeholder="Factory Address"
                  className="w-full mb-4 p-3 bg-black/40 border border-white/10 rounded-lg"
                />

                <input
                  name="certificateUrl"
                  onChange={manufacturerChangeHandler}
                  placeholder="Certificate URL"
                  className="w-full mb-4 p-3 bg-black/40 border border-white/10 rounded-lg"
                />

                <input
                  name="image"
                  type="file"
                  onChange={manufacturerChangeHandler}
                  className="w-full mb-4 p-3 bg-black/40 border border-white/10 rounded-lg"
                />

                <input
                  name="password"
                  type="password"
                  onChange={manufacturerChangeHandler}
                  placeholder="Password"
                  className="w-full mb-6 p-3 bg-black/40 border border-white/10 rounded-lg"
                />
                <button
                  type="button"
                  onClick={sendOTP}
                  className="mb-4 px-4 py-2 bg-yellow-500 text-black rounded-lg"
                >
                  Send OTP
                </button>
                <input
                  name="otp"
                  placeholder="Enter OTP"
                  onChange={manufacturerChangeHandler}
                  className="w-full mb-4 p-3 bg-black/40 border border-white/10 rounded-lg"
                />

                <button className="w-full py-3 bg-cyan-500 rounded-lg text-black font-semibold hover:bg-cyan-400">
                  Register Manufacturer
                </button>
              </div>
            )}

            {role === "distributor" && (
              <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-xl">
                <h2 className="text-2xl font-semibold mb-6">
                  Distributor Signup
                </h2>

                <input
                  name="distributorName"
                  onChange={(e) => changeHandler(e)}
                  placeholder="Distributor Name"
                  className="w-full mb-4 p-3 bg-black/40 border border-white/10 rounded-lg"
                />

                <input
                  name="distributorEmail"
                  onChange={(e) => changeHandler(e)}
                  placeholder="Distributor Email"
                  type="email"
                  className="w-full mb-4 p-3 bg-black/40 border border-white/10 rounded-lg"
                />

                <input
                  name="licenseNumber"
                  onChange={(e) => changeHandler(e)}
                  placeholder="License Number"
                  className="w-full mb-4 p-3 bg-black/40 border border-white/10 rounded-lg"
                />

                <input
                  name="gstNumber"
                  onChange={(e) => changeHandler(e)}
                  placeholder="GST Number"
                  className="w-full mb-4 p-3 bg-black/40 border border-white/10 rounded-lg"
                />

                <input
                  name="warehouseAddress"
                  onChange={(e) => changeHandler(e)}
                  placeholder="Warehouse Address"
                  className="w-full mb-4 p-3 bg-black/40 border border-white/10 rounded-lg"
                />

                <input
                  name="contactNumber"
                  onChange={(e) => changeHandler(e)}
                  placeholder="Contact Number"
                  className="w-full mb-4 p-3 bg-black/40 border border-white/10 rounded-lg"
                />

                <input
                  name="password"
                  type="password"
                  onChange={(e) => changeHandler(e)}
                  placeholder="Password"
                  className="w-full mb-6 p-3 bg-black/40 border border-white/10 rounded-lg"
                />

                <button className="w-full py-3 bg-cyan-500 rounded-lg text-black font-semibold hover:bg-cyan-400">
                  Register Distributor
                </button>
              </div>
            )}

            {role === "pharmacy" && (
              <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-xl">
                <h2 className="text-2xl font-semibold mb-6">Pharmacy Signup</h2>

                <input
                  name="pharmacyName"
                  onChange={(e) => changeHandler(e)}
                  placeholder="Pharmacy Name"
                  className="w-full mb-4 p-3 bg-black/40 border border-white/10 rounded-lg"
                />

                <input
                  name="pharmacyEmail"
                  onChange={(e) => changeHandler(e)}
                  placeholder="Pharmacy Email"
                  type="email"
                  className="w-full mb-4 p-3 bg-black/40 border border-white/10 rounded-lg"
                />

                <input
                  name="drugLicenseNumber"
                  onChange={(e) => changeHandler(e)}
                  placeholder="Drug License Number"
                  className="w-full mb-4 p-3 bg-black/40 border border-white/10 rounded-lg"
                />

                <input
                  name="gstNumber"
                  onChange={(e) => changeHandler(e)}
                  placeholder="GST Number"
                  className="w-full mb-4 p-3 bg-black/40 border border-white/10 rounded-lg"
                />

                <input
                  name="pharmacyAddress"
                  onChange={(e) => changeHandler(e)}
                  placeholder="Pharmacy Address"
                  className="w-full mb-4 p-3 bg-black/40 border border-white/10 rounded-lg"
                />

                <input
                  name="contactNumber"
                  onChange={(e) => changeHandler(e)}
                  placeholder="Contact Number"
                  className="w-full mb-4 p-3 bg-black/40 border border-white/10 rounded-lg"
                />

                <input
                  name="password"
                  type="password"
                  onChange={(e) => changeHandler(e)}
                  placeholder="Password"
                  className="w-full mb-6 p-3 bg-black/40 border border-white/10 rounded-lg"
                />

                <button className="w-full py-3 bg-cyan-500 rounded-lg text-black font-semibold hover:bg-cyan-400">
                  Register Pharmacy
                </button>
              </div>
            )}

            {role === "patient" && (
              <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-xl">
                <h2 className="text-2xl font-semibold mb-6">Patient Signup</h2>

                <input
                  name="fullName"
                  onChange={(e) => changeHandler(e)}
                  placeholder="Full Name"
                  className="w-full mb-4 p-3 bg-black/40 border border-white/10 rounded-lg"
                />

                <input
                  name="email"
                  onChange={(e) => changeHandler(e)}
                  placeholder="Email"
                  type="email"
                  className="w-full mb-4 p-3 bg-black/40 border border-white/10 rounded-lg"
                />

                <input
                  name="phoneNumber"
                  onChange={(e) => changeHandler(e)}
                  placeholder="Phone Number"
                  className="w-full mb-4 p-3 bg-black/40 border border-white/10 rounded-lg"
                />

                <input
                  name="password"
                  type="password"
                  onChange={(e) => changeHandler(e)}
                  placeholder="Password"
                  className="w-full mb-6 p-3 bg-black/40 border border-white/10 rounded-lg"
                />

                <button className="w-full py-3 bg-cyan-500 rounded-lg text-black font-semibold hover:bg-cyan-400">
                  Register Patient
                </button>
              </div>
            )}
          </div>
        </form>
      </section>
    </div>
  );
}
