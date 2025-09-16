// src/pages/Trash.jsx
import React, { useEffect, useState } from 'react';
import api from '../api/api';

export default function Trash() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetchTrash();
  }, []);

  async function fetchTrash() {
    try {
      const res = await api.get('/products');
      setItems(res.data.filter(p => p.deleted)); // só os deletados
    } catch (err) {
      console.error(err);
    }
  }

  async function restore(id) {
    await api.patch(`/products/${id}`, { deleted: false });
    fetchTrash();
  }

  async function hardDelete(id) {
    await api.delete(`/products/${id}`);
    fetchTrash();
  }

  return (
    <div className="pt-4">
      <h2>Lixeira</h2>
      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nome</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {items.map(i => (
            <tr key={i.id}>
              <td>{i.id}</td>
              <td>{i.name}</td>
              <td>
                <button
                  className="btn btn-sm btn-success me-2"
                  onClick={() => restore(i.id)}
                >
                  Restaurar
                </button>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => hardDelete(i.id)}
                >
                  Excluir definitivamente
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
