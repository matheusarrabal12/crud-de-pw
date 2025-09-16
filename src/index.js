// src/index.js
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Bootstrap para estilização
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css'; // opcional, caso queira estilos próprios

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
