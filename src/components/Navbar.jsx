import React from "react";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import logo from "../assets/images/Logo.png";
import logout from "../assets/images/Logout.png";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Logout error:", error.message);
    }
  };
  return (
    <div className="w-full bg-blue-500 p-3 flex justify-between items-center">
      <img
        src={logo}
        alt=""
        className="w-23 cursor-pointer"
        onClick={() => navigate("/")}
      />
      <button
        onClick={handleLogout}
        className=" bg-white p-2 rounded-2xl text-blue-900 font-semibold cursor-pointer hover:bg-gray-200 flex justify-center items-center gap-1"
      >
        <img src={logout} alt="" />
        Logout
      </button>
    </div>
  );
};

export default Navbar;
