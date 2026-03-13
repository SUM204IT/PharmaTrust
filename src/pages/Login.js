import { useState } from "react";
import Navbar from "../components/common/Navbar";
import { motion } from "framer-motion";
import { apiConnector } from "../services/apiConnector";
import { apiurl } from "../services/api";
import { useNavigate, Link } from "react-router-dom";

export default function LoginPage() {

  const navigate = useNavigate();

  const [role, setRole] = useState("");

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const changeHandler = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    if (!role) {
      alert("Please select a role");
      return;
    }

    try {

      if(role==="Manufacturer"){
        const response = await apiConnector(
        "POST",
        apiurl.MANUFACTURERLOGIN_URL,
        formData
      );
      }

      console.log("Login success:", response.data);

      alert("Login Successful");

      navigate("/");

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

<div className="min-h-screen overflow-x-hidden text-white
bg-gradient-to-br from-[#0f172a] via-[#020617] to-[#020617]">

<Navbar />

<section className="pt-40 pb-20 flex flex-col items-center px-6">

<motion.h1
initial={{ opacity: 0, y: 40 }}
animate={{ opacity: 1, y: 0 }}
className="text-6xl font-bold bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-400 text-transparent bg-clip-text"
>
Login
</motion.h1>

<p className="mt-6 text-gray-400 text-lg">
Select your role and login
</p>

{/* ROLE BUTTONS */}

<div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-6">

<button
onClick={() => setRole("manufacturer")}
className={`px-6 py-3 rounded-xl border transition
${role === "manufacturer"
? "bg-cyan-500 text-black"
: "bg-white/5 border-white/10 hover:bg-cyan-500 hover:text-black"}`}
>
Manufacturer
</button>

<button
onClick={() => setRole("distributor")}
className={`px-6 py-3 rounded-xl border transition
${role === "distributor"
? "bg-cyan-500 text-black"
: "bg-white/5 border-white/10 hover:bg-cyan-500 hover:text-black"}`}
>
Distributor
</button>

<button
onClick={() => setRole("pharmacy")}
className={`px-6 py-3 rounded-xl border transition
${role === "pharmacy"
? "bg-cyan-500 text-black"
: "bg-white/5 border-white/10 hover:bg-cyan-500 hover:text-black"}`}
>
Pharmacy
</button>

<button
onClick={() => setRole("patient")}
className={`px-6 py-3 rounded-xl border transition
${role === "patient"
? "bg-cyan-500 text-black"
: "bg-white/5 border-white/10 hover:bg-cyan-500 hover:text-black"}`}
>
Patient
</button>

</div>

<form onSubmit={submitHandler}>

<div className="mt-16 w-full max-w-md">

<div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-xl">

<h2 className="text-2xl font-semibold mb-6">
Account Login
</h2>

<input
name="email"
type="email"
placeholder="Email"
onChange={changeHandler}
className="w-full mb-4 p-3 bg-black/40 border border-white/10 rounded-lg"
/>

<input
name="password"
type="password"
placeholder="Password"
onChange={changeHandler}
className="w-full mb-6 p-3 bg-black/40 border border-white/10 rounded-lg"
/>

<button
className="w-full py-3 bg-cyan-500 rounded-lg text-black font-semibold hover:bg-cyan-400"
>
Login
</button>

<p className="text-gray-400 text-sm mt-6 text-center">
Don't have an account?{" "}
<Link
to="/signup"
className="text-cyan-400 hover:underline"
>
Sign Up
</Link>
</p>

</div>

</div>

</form>

</section>

</div>

  );
}