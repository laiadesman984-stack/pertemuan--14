import React from 'react';
import ReactDOM from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css'; // <-- INI WAJIB ADA agar grid Bootstrap aktif
import reportWebVitals from './reportWebVitals';
import Catalog from './catalog';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/* Cukup panggil Catalog saja, semua isi diatur di dalam catalog.js */}
    <Catalog />
  </React.StrictMode>
);

reportWebVitals();