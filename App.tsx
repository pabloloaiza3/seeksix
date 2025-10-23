import React from 'react';
import { HashRouter, Route, Routes, Navigate } from 'react-router-dom';
import { AppProvider, useAppContext } from './context/AppContext';
import Header from './components/Header';
import DiscoveryPage from './pages/DiscoveryPage';
import EventDetailPage from './pages/EventDetailPage';
import HostDashboardPage from './pages/HostDashboardPage';
import CreateEventPage from './pages/CreateEventPage';
import VirtualRoomPage from './pages/VirtualRoomPage';
import ProfilePage from './pages/ProfilePage';
import Footer from './components/Footer';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import OnboardingModal from './components/OnboardingModal';
import AboutPage from './pages/AboutPage';
import BlogPage from './pages/BlogPage';
import BlogPostPage from './pages/BlogPostPage';
import HelpCenterPage from './pages/HelpCenterPage';
import LegalPage from './pages/LegalPage';
import SettingsPage from './pages/SettingsPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import SuperAdminDashboardPage from './pages/SuperAdminDashboardPage';
import WaitingRoomPage from './pages/WaitingRoomPage';
import AllEventsPage from './pages/AllEventsPage';
import ConfirmModal from './components/confirmModal'; // ✅ añadido para el modal global
import { Role } from './types';

// ============================
// 🔒 RUTAS PROTEGIDAS
// ============================

// Para cualquier usuario logueado
const ProtectedRoute = ({ children }: { children?: React.ReactNode }) => {
  const { currentUser } = useAppContext();
  if (!currentUser) return <Navigate to="/login" replace />;
  return <>{children}</>;
};

// Para administradores y super administradores
const AdminRoute = ({ children }: { children?: React.ReactNode }) => {
  const { currentUser } = useAppContext();

  if (currentUser === undefined) {
    return (
      <div className="flex justify-center items-center h-screen text-brand-dark text-lg">
        Cargando...
      </div>
    );
  }

  if (!currentUser || (currentUser.role !== 'ADMIN' && currentUser.role !== 'SUPERADMIN')) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};

// ============================
// 🧱 CONTENIDO PRINCIPAL
// ============================
const AppContent = () => {
  const { showOnboardingModal, setShowOnboardingModal } = useAppContext();

  return (
    <div className="flex flex-col min-h-screen bg-brand-light">
      {/* 🔹 Header fijo con botón de cierre de sesión */}
      <Header />

      {/* 🔹 Contenido principal */}
      <main className="flex-grow container mx-auto px-4 py-8">
        <Routes>
          {/* =====================
              PÁGINAS PÚBLICAS
          ===================== */}
          <Route path="/" element={<DiscoveryPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/events" element={<AllEventsPage />} />
          <Route path="/event/:id" element={<EventDetailPage />} />
          <Route path="/profile/:id" element={<ProfilePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
          <Route path="/help" element={<HelpCenterPage />} />
          <Route path="/legal" element={<LegalPage />} />

          {/* =====================
              RUTAS PROTEGIDAS (USUARIOS LOGUEADOS)
          ===================== */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <HostDashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/create-event"
            element={
              <ProtectedRoute>
                <CreateEventPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/edit-event/:id"
            element={
              <ProtectedRoute>
                <CreateEventPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/room/:id"
            element={
              <ProtectedRoute>
                <VirtualRoomPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/waiting/:id"
            element={
              <ProtectedRoute>
                <WaitingRoomPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/settings"
            element={
              <ProtectedRoute>
                <SettingsPage />
              </ProtectedRoute>
            }
          />

          {/* =====================
              PANELES DE ADMINISTRACIÓN
          ===================== */}
          <Route
            path="/admin"
            element={
              <AdminRoute>
                <AdminDashboardPage />
              </AdminRoute>
            }
          />
          <Route
            path="/superadmin"
            element={
              <AdminRoute>
                <SuperAdminDashboardPage />
              </AdminRoute>
            }
          />

          {/* =====================
              PÁGINA NO ENCONTRADA
          ===================== */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      {/* 🔹 Footer */}
      <Footer />

      {/* 🔹 Modal de onboarding existente */}
      <OnboardingModal
        isOpen={showOnboardingModal}
        onClose={() => setShowOnboardingModal(false)}
      />

      {/* 🔹 Contenedor global de modales (React Portal) */}
      <div id="modal-root"></div>
    </div>
  );
};

// ============================
// 🧠 COMPONENTE PRINCIPAL
// ============================
function App() {
  return (
    <AppProvider>
      <HashRouter>
        <AppContent />
      </HashRouter>
    </AppProvider>
  );
}

export default App;
