import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar__brand">DompetIn</div>
      <div className="navbar__buttons">
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            isActive ? "navbar__link active" : "navbar__link"
          }
          end
        >
          Dashboard
        </NavLink>
        <div className="navbar__separator" />
        <NavLink
          to="/transaksi"
          className={({ isActive }) =>
            isActive ? "navbar__link active" : "navbar__link"
          }
        >
          Transaksi
        </NavLink>
        <div className="navbar__separator" />
        <NavLink
          to="/analisis"
          className={({ isActive }) =>
            isActive ? "navbar__link active" : "navbar__link"
          }
        >
          Analisis
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
