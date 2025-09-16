// src/components/Navbar.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { FaBoxOpen } from 'react-icons/fa';

export default function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-dark sticky-top">
      <div className="container-fluid">
        <Link to="/dashboard" className="navbar-brand">
          <FaBoxOpen /> Meu CRUD de Produtos
        </Link>
        <div>
          <Link to="/products/new" className="btn btn-sm btn-success me-2">
            Novo Produto
          </Link>
          <Link to="/trash" className="btn btn-sm btn-secondary">
            Lixeira
          </Link>
        </div>
      </div>
    </nav>
  );
}
