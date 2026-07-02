import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AdminRoutes from './admin/routes/AdminRoutes';
import { Toaster } from 'react-hot-toast';
import { ThemeProvider } from './admin/context/ThemeContext';

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Toaster position="top-right" />
        <Routes>
          <Route path="/admin/*" element={<AdminRoutes />} />
          {/* Redirect root to admin for now since this is a dedicated admin project */}
          <Route path="/" element={<Navigate to="/admin/dashboard" replace />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
