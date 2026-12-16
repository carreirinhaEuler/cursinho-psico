// src/ProtectedRoutes/ProtectedRouteNoticias.jsx
import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';

export default function ProtectedRouteNoticias() {
  const token = localStorage.getItem('token');

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  try {
    const decoded = jwtDecode(token);
    const tipo = (decoded.tipo || decoded.tipoUsuario || '').toLowerCase();
    const permitido = tipo === 'administrador' || tipo === 'admin';

    if (!permitido) {
      return <Navigate to="/" replace />;
    }

    return <Outlet />;
  } catch {
    return <Navigate to="/login" replace />;
  }
}