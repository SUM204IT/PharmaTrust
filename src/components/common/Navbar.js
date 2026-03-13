import { useState } from "react"
import { motion } from "framer-motion"
import { Menu, X } from "lucide-react"
import {Link} from "react-router-dom"
import { useSelector } from 'react-redux';
import ProfileDropDown from "./ProfileDropDown";

export default function Navbar(){
  const {token, user} = useSelector((state) => state.auth || null);

const [open,setOpen]=useState(false)

return(

<header className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-black/40 border-b border-white/10">

<div className="max-w-7xl mx-auto px-8 py-4 flex items-center justify-between">

{/* LOGO */}

<motion.h1
whileHover={{scale:1.05}}
className="text-2xl font-bold text-cyan-400 cursor-pointer"
>

PharmaTrust AI

</motion.h1>

{/* DESKTOP MENU */}

<nav className="hidden md:flex items-center gap-10 text-gray-300">

<Link to="/">Home</Link>
<Link to="/manufacturer-dashboard">Manufacturer</Link>
<Link to="/pharmacy-dashboard">Pharmacy</Link>
<Link to="/regulator">Regulator</Link>

</nav>

{/* BUTTON */}

<div className="hidden md:block">

{
    token !== null ? (

<div>
        <motion.button
whileHover={{scale:1.05}}
whileTap={{scale:0.95}}
className="px-5 py-2 bg-cyan-500 rounded-lg text-black font-semibold"
>

Dashboard

</motion.button>

{/* Profile */}
        (
          <div className="relative inline-block group">
            <img
              src={user?.image}
              alt="profile"
              className="w-8 h-8 rounded-full cursor-pointer"
            />
            <div className="absolute right-0 mt-2 w-48 bg-richblack-800 text-white rounded-lg shadow-lg
                            opacity-0 invisible group-hover:opacity-100 group-hover:visible
                            transition-all duration-300 z-50">
              <ProfileDropDown />
            </div>
          </div>
        )

</div>
    ):
    (
        <div className="flex flex-row gap-5">

            <Link to="/login" className="px-5 py-2 bg-cyan-500 rounded-lg text-black font-semibold  hover:scale-95 transition-all duration-200" >Login</Link>

            <Link to="/signup" className="px-5 py-2 bg-cyan-500 rounded-lg text-black font-semibold  hover:scale-95 transition-all duration-200" >Sign up</Link>

        </div>
    )
}



</div>

{/* MOBILE MENU BUTTON */}

<button
className="md:hidden"
onClick={()=>setOpen(!open)}
>

{open ? <X size={28}/> : <Menu size={28}/>}

</button>

</div>

{/* MOBILE MENU */}

{open && (

<motion.div
initial={{opacity:0,y:-20}}
animate={{opacity:1,y:0}}
className="md:hidden px-8 pb-6 flex flex-col gap-4 text-gray-300"
>

<a>Features</a>
<a>How It Works</a>
<a>Demo</a>
<a>Docs</a>

<button className="mt-2 bg-cyan-500 py-2 rounded-lg text-black font-semibold">

Dashboard

</button>

</motion.div>

)}

</header>

)

}