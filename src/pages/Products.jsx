// src/pages/Products.jsx
import React, { useEffect, useState } from 'react';
import DataTable from 'react-data-table-component';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/api';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const columns = [
    { name: 'ID', selector: row => row.id, sortable: true, width: '70px' },
    { name: 'Nome', selector: row => row.name, sortable: true },
    { name: 'Preço', selector: row => `R$ ${row.price.toFixed(2)}`, sortable: true },
    {
      name: 'Ações',
      cell: row => (
        <div>
          <button
            className="btn btn-sm btn-primary me-1"
            onClick={() => navigate(`/products/${row.id}/edit`)}
          >
            Editar
          </button>
          <button
            className="btn btn-sm btn-danger"
            onClick={() => handleDelete(row.id)}
          >
            Excluir
          </button>
        </div>
      )
    }
  ];

  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {
    setLoading(true);
    try {
      const res = await api.get('/products');
      const data = res.data.filter(p => !p.deleted); // só mostra os ativos
      setProducts(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id) {
    // Soft delete
    await api.patch(`/products/${id}`, { deleted: true });
    fetchProducts();
  }

  return (
    <div className="pt-4">
      <div className="d-flex justify-content-between mb-3">
        <h2>Produtos</h2>
        <Link to="/products/new" className="btn btn-success">Novo Produto</Link>
      </div>

      <DataTable
        columns={columns}
        data={products}
        progressPending={loading}
        pagination
        highlightOnHover
        responsive
      />
    </div>
  );
}

