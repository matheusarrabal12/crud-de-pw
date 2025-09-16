// src/pages/ProductForm.jsx
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api/api';

export default function ProductForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState({ name: '', price: '' });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (id) loadProduct();
  }, [id]);

  async function loadProduct() {
    try {
      const res = await api.get(`/products/${id}`);
      setData(res.data);
    } catch (err) {
      console.error(err);
    }
  }

  function validate() {
    const e = {};
    if (!data.name || data.name.length < 3) e.name = 'Nome mínimo 3 caracteres.';
    if (!data.price || isNaN(Number(data.price))) e.price = 'Preço inválido.';
    return e;
  }

  async function handleSubmit(ev) {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;

    try {
      if (id) {
        await api.put(`/products/${id}`, { ...data, price: Number(data.price) });
      } else {
        await api.post('/products', { ...data, price: Number(data.price), deleted: false });
      }
      navigate('/products');
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <div className="pt-4">
      <h2>{id ? 'Editar Produto' : 'Novo Produto'}</h2>
      <form onSubmit={handleSubmit} style={{ maxWidth: 600 }}>
        <div className="mb-3">
          <label className="form-label">Nome</label>
          <input
            className={`form-control ${errors.name ? 'is-invalid' : ''}`}
            value={data.name}
            onChange={e => setData({ ...data, name: e.target.value })}
          />
          {errors.name && <div className="invalid-feedback">{errors.name}</div>}
        </div>

        <div className="mb-3">
          <label className="form-label">Preço</label>
          <input
            className={`form-control ${errors.price ? 'is-invalid' : ''}`}
            value={data.price}
            onChange={e => setData({ ...data, price: e.target.value })}
          />
          {errors.price && <div className="invalid-feedback">{errors.price}</div>}
        </div>

        <button className="btn btn-primary" type="submit">Salvar</button>
      </form>
    </div>
  );
}
