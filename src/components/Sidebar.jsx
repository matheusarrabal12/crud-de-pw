// src/components/Sidebar.jsx
import React from 'react';
import { NavLink } from 'react-router-dom';

export default function Sidebar() {
  return (
    <nav className="col-md-2 d-none d-md-block bg-light sidebar">
      <div className="position-sticky pt-3">
        <ul className="nav flex-column">
          <li className="nav-item">
            <NavLink className="nav-link" to="/dashboard">
              Dashboard
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink className="nav-link" to="/products">
              Produtos
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink className="nav-link" to="/trash">
              Lixeira
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
}
