import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import { Role } from "../types";
import ConfirmModal from "../components/confirmModal";

const Header: React.FC = () => {
  const { currentUser, logout } = useAppContext();
  const location = useLocation();
  const navigate = useNavigate();

  const [showLogoutModal, setShowLogoutModal] = useState(false);

  // 🔹 Mostrar modal de cierre de sesión
  const handleLogout = () => setShowLogoutModal(true);

  // 🔹 Confirmar cierre
  const confirmLogout = () => {
    logout();
    setShowLogoutModal(false);
    navigate("/login");
  };

  // 🔹 Cancelar cierre
  const cancelLogout = () => setShowLogoutModal(false);

  // ==========================
  // 🔹 Generar enlaces por rol
  // ==========================
  const navLinks: { path: string; label: string }[] = [];

  if (
    currentUser?.role === Role.Admin ||
    currentUser?.role === Role.SuperAdmin
  ) {
    navLinks.push({ path: "/admin", label: "Panel Admin" });
  }

  if (currentUser?.role === Role.Host) {
    navLinks.push({ path: "/dashboard", label: "Mi Panel de Host" });
    navLinks.push({ path: "/create-event", label: "Crear Evento" });
  }

  // ==========================
  // 🔹 Render principal
  // ==========================
  return (
    <header className="bg-white/80 backdrop-blur-sm sticky top-0 z-50 shadow-subtle">
      <div className="container mx-auto flex justify-between items-center p-4">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-brand-dark">
          Seek<span className="text-brand-accent">Six</span>
        </Link>

        {/* Navegación */}
        <nav className="hidden md:flex items-center space-x-6">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-lg font-medium transition-colors duration-300 ${
                location.pathname === link.path
                  ? "text-brand-primary"
                  : "text-gray-600 hover:text-brand-primary"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Sección derecha */}
        <div className="flex items-center space-x-4">
          {currentUser ? (
            <>
              {/* Perfil */}
              <Link
                to={
                  currentUser?.role === "SUPERADMIN"
                    ? "/superadmin"
                    : currentUser?.role === "ADMIN"
                    ? "/admin"
                    : currentUser?.role === "HOST"
                    ? "/dashboard"
                    : `/profile/${currentUser?.id}`
                }
                className="flex items-center space-x-2 group"
              >
                <img
                  src={
                    currentUser.avatar ||
                    `https://picsum.photos/seed/${currentUser.name}/200`
                  }
                  alt={currentUser.name}
                  className="w-10 h-10 rounded-full border-2 border-brand-primary group-hover:border-brand-accent transition-colors"
                />
                <div className="hidden sm:flex flex-col leading-tight">
                  <span className="text-brand-dark font-medium group-hover:text-brand-accent transition-colors">
                    {currentUser.name}
                  </span>
                  <span className="text-xs text-gray-500 capitalize">
                    {currentUser.role === "SUPERADMIN"
                      ? "Super Administrador"
                      : currentUser.role === "ADMIN"
                      ? "Administrador"
                      : currentUser.role === "HOST"
                      ? "Anfitrión"
                      : "Usuario"}
                  </span>
                </div>
              </Link>

              {/* Botón logout */}
              <button
                onClick={handleLogout}
                className="bg-brand-secondary hover:bg-brand-secondary-dark text-white font-bold py-2 px-4 rounded-lg transition-colors"
              >
                Cerrar Sesión
              </button>

              {/* 🔹 Modal visual centrado con blur */}
              <ConfirmModal
                isOpen={showLogoutModal}
                title="Cerrar sesión"
                message={`¿Seguro que deseas cerrar tu sesión, ${currentUser?.name}?`}
                confirmLabel="Cerrar sesión"
                cancelLabel="Cancelar"
                onConfirm={confirmLogout}
                onCancel={cancelLogout}
              />
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="text-lg font-medium text-gray-600 hover:text-brand-primary transition-colors"
              >
                Iniciar Sesión
              </Link>
              <Link
                to="/register"
                className="bg-brand-primary hover:bg-brand-primary-dark text-white font-bold py-2 px-4 rounded-lg transition-colors"
              >
                Registrarse
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
