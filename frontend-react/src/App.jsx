// /src/App.jsx (Corregido, sin BrowserRouter)

import React from 'react';
// --- CAMBIO 1: Quitamos 'BrowserRouter' de esta importación ---
import { Routes, Route } from 'react-router-dom';

// Importamos los componentes
import Navbar from './components/Navbar';
import Inicio from './pages/Inicio';
import Usuarios from './pages/usuarios.jsx';
import Publicaciones from './pages/publicaciones.jsx';
import PublicacionDetalle from './pages/PublicacionDetalle.jsx';
import Error404 from './pages/Error404';

import './styless/App.css'; 

export default function App() {
  return (
    // --- CAMBIO 2: Quitamos la etiqueta <BrowserRouter> de aquí ---
    <div className="app-root">
      <Navbar />

      <main className="container">
        {/* 'Routes' ahora funciona porque el 'BrowserRouter' está en main.jsx */}
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/usuarios" element={<Usuarios />} />
          <Route 
            path="/usuarios/:id/publicaciones" 
            element={<Publicaciones />} 
          />
          <Route 
            path="/publicaciones/:id" 
            element={<PublicacionDetalle />} 
          />
          <Route path="*" element={<Error404 />} />
        </Routes>
      </main>
    </div>
    // --- CAMBIO 3: Quitamos la etiqueta de cierre </BrowserRouter> ---
  );
}