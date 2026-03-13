import './App.css';
import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import ManufacturerSignup from './pages/ManufacturerSignup';
import SignUp from './pages/SignUp';
import Login from "./pages/Login"
import { useSelector } from 'react-redux';
import { useEffect } from 'react';
import ManufacturerDashboard from './pages/ManufacturerDashboard';
import PharmacyDashboard from "./pages/PharmacyDashboard";

function App() {
  const {token} = useSelector((state) => state.auth || null);

  useEffect(() => {
    console.log(token);
  }, [])
  

  return (
    <Routes>

      <Route path="/" element={<HomePage/>} />
      <Route path="/manufacturer-signup" element={<ManufacturerSignup/>} />
      <Route path="/signup" element={<SignUp/>} />
      <Route path="/login" element={<Login/>} />
      <Route path="/manufacturer-dashboard" element={<ManufacturerDashboard/>}/>
      <Route path="/pharmacy-dashboard" element={<PharmacyDashboard/>}/>


    </Routes>
  );
}

export default App;
