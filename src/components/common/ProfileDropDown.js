import React from 'react';
import { logout } from '../../redux/slices/authSlice';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { MdLogout } from "react-icons/md";
import { CgProfile } from "react-icons/cg";
import { MdLockReset } from "react-icons/md";

const ProfileDropDown = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { token, user } = useSelector((state) => state.auth);

  function logoutHandler() {
    dispatch(logout());
    navigate("/")
  }

  return (
    <div className="bg-richblack-800 border border-richblack-700 rounded-xl shadow-xl w-60 py-4 px-3 flex flex-col items-center text-richblack-25 font-semibold">

      {/* Avatar */}
      <img
        src={user.image}
        alt="Profile"
        className="w-16 h-16 rounded-full border-2 border-yellow-200 shadow-md mb-3"
      />

      {/* Username */}
      <p className="text-yellow-200 font-bold text-lg mb-3">{user.name}</p>

      <div className="w-full border-t border-richblack-700 mb-3"></div>

      {/* Links */}
      <Link 
        to="/profile" 
        className="flex items-center gap-2 w-full px-3 py-2 rounded-md hover:bg-richblack-700 transition-colors duration-200"
      >
        <CgProfile className="text-yellow-200 text-lg"/>
        <span className="text-richblack-25 font-medium">My Profile</span>
      </Link>

      <Link 
        to="/reset-password" 
        className="flex items-center gap-2 w-full px-3 py-2 rounded-md hover:bg-richblack-700 transition-colors duration-200"
      >
        <MdLockReset className="text-yellow-200 text-lg"/>
        <span className="text-richblack-25 font-medium">Reset Password</span>
      </Link>

      <button 
        onClick={logoutHandler} 
        className="flex items-center gap-2 w-full px-3 py-2 rounded-md hover:bg-red-600 transition-colors duration-200 text-richblack-25 font-medium"
      >
        <MdLogout className="text-red-400 text-lg"/>
        <span>Logout</span>
      </button>

    </div>
  )
}

export default ProfileDropDown;