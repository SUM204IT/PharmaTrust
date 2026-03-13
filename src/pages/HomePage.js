import Navbar from "../components/common/Navbar"
import Hero3D from "../components/Home/Hero3D"
import SupplyChain3D from "../components/Home/SupplyChain3D"
import FeatureCard from "../components/Home/FeatureCard"

import { motion } from "framer-motion"

import {
Shield,
Database,
ScanLine,
Cpu,
Activity,
Pill
} from "lucide-react"
import { useSelector } from "react-redux"
import { Link } from "react-router-dom"

export default function HomePage(){

    const {token} = useSelector((state) => state.auth || null);

return(

<div className="min-h-screen overflow-x-hidden text-white
bg-gradient-to-br from-[#0f172a] via-[#020617] to-[#020617]">

<Navbar/>

{/* HERO */}

<section className="relative pt-36 h-[115vh] flex items-center justify-center">

<div className="absolute inset-0">
<Hero3D/>
</div>

<div className="relative z-10 text-center max-w-5xl px-6">

<motion.h1
initial={{opacity:0,y:40}}
animate={{opacity:1,y:0}}
transition={{duration:1}}
className="text-8xl font-bold leading-tight bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-400 text-transparent bg-clip-text"
>

PharmaTrust AI

</motion.h1>

<motion.p
initial={{opacity:0}}
animate={{opacity:1}}
transition={{delay:0.5}}
className="mt-8 text-2xl text-gray-300"
>

AI + Blockchain system that tracks every medicine bottle
from manufacturer to patient and stops counterfeit drugs.

</motion.p>

<div className="mt-12 flex justify-center gap-6">

<Link className="px-10 py-5 bg-cyan-500 rounded-xl text-black font-semibold hover:bg-cyan-400" 

to={
    token===null ? (
        "/login"
    ):
    (
        "/demo"
    )
}

>Try Demo</Link>

<Link className="px-10 py-5 bg-cyan-500 rounded-xl text-black font-semibold hover:bg-cyan-400" 

to={
    token===null ? (
        "/login"
    ):
    (
        "/learn-more"
    )
}

>Learn More</Link>

</div>

</div>

</section>


{/* PROBLEM */}

<section className="py-32 text-center max-w-6xl mx-auto px-6">

<h2 className="text-5xl font-bold mb-10">

The Counterfeit Drug Crisis

</h2>

<p className="text-xl text-gray-400 leading-relaxed">

Millions of counterfeit medicines enter the pharmaceutical
supply chain every year. Patients cannot verify medicine
authenticity. PharmaTrust AI solves this using blockchain
tracking and AI monitoring.

</p>

</section>


{/* FEATURES */}

<section className="max-w-7xl mx-auto px-6 py-28 grid md:grid-cols-2 lg:grid-cols-3 gap-10">

<FeatureCard
icon={Shield}
title="Global Kill Switch"
desc="Regulators instantly disable unsafe medicine batches nationwide."
/>

<FeatureCard
icon={Database}
title="Immutable Ledger"
desc="Blockchain permanently records pharmaceutical transactions."
/>

<FeatureCard
icon={ScanLine}
title="QR Medicine Verification"
desc="Patients scan QR codes to verify medicine authenticity."
/>

<FeatureCard
icon={Activity}
title="AI Sentinel"
desc="AI monitors purity levels and supply chain anomalies."
/>

<FeatureCard
icon={Cpu}
title="AI Risk Detection"
desc="Machine learning analyzes complaints and distribution data."
/>

<FeatureCard
icon={Pill}
title="Tokenized Medicines"
desc="Every medicine batch receives a blockchain token."
/>

</section>


{/* BLOCKCHAIN SUPPLY CHAIN */}

<section className="py-32 text-center">

<h2 className="text-5xl font-bold mb-16">

Blockchain Supply Chain Visualization

</h2>

<SupplyChain3D/>

</section>


{/* HOW IT WORKS */}

<section className="py-32 bg-white/5 backdrop-blur">

<div className="max-w-6xl mx-auto text-center px-6">

<h2 className="text-5xl font-bold mb-20">

How PharmaTrust Works

</h2>

<div className="grid md:grid-cols-4 gap-12 text-gray-300">

<div className="bg-white/5 p-8 rounded-xl">

<h4 className="text-xl font-semibold mb-4">
1. Manufacturing
</h4>

<p>
Manufacturer uploads batch data and lab report to blockchain.
</p>

</div>

<div className="bg-white/5 p-8 rounded-xl">

<h4 className="text-xl font-semibold mb-4">
2. Distribution
</h4>

<p>
Every supply chain transaction is recorded immutably.
</p>

</div>

<div className="bg-white/5 p-8 rounded-xl">

<h4 className="text-xl font-semibold mb-4">
3. AI Monitoring
</h4>

<p>
AI analyzes complaints and detects unsafe medicine batches.
</p>

</div>

<div className="bg-white/5 p-8 rounded-xl">

<h4 className="text-xl font-semibold mb-4">
4. Global Recall
</h4>

<p>
Regulators activate kill switch to block unsafe medicines.
</p>

</div>

</div>

</div>

</section>


{/* CTA */}

<section className="py-32 text-center">

<h2 className="text-5xl font-bold mb-8">

Protecting Global Public Health

</h2>

<p className="text-xl text-gray-400 max-w-3xl mx-auto mb-12">

PharmaTrust AI ensures every medicine can be
verified, tracked, and trusted worldwide.

</p>

<button className="px-12 py-6 bg-indigo-500 rounded-xl hover:bg-indigo-400">

Launch Platform

</button>

</section>


{/* FOOTER */}

<footer className="border-t border-white/10 py-10 text-center text-gray-500">

PharmaTrust AI • Blockchain Powered Pharmaceutical Safety

</footer>

</div>

)

}