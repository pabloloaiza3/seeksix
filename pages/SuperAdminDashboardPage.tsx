import React, { useEffect, useState } from "react";
import axios from "axios";
import { User } from "../types";
import ConfirmModal from "../components/confirmModal"; // ✅ Modal visual de confirmación

const SuperAdminDashboardPage: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  // Estados para el modal
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [modalAction, setModalAction] = useState<"activate" | "deactivate" | null>(null);

  // =====================================================
  // 🔹 Cargar usuarios desde el backend
  // =====================================================
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axios.get("http://localhost:4000/api/superadmin/users");
        setUsers(res.data);
      } catch (error) {
        console.error("Error al cargar usuarios:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  // =====================================================
  // 🔹 Filtrar según roles
  // =====================================================
  const admins = users.filter((u) => u.role === "ADMIN");
  const normalUsers = users.filter((u) => u.role === "USER" || u.role === "HOST");

  // =====================================================
  // 🔹 Crear nuevo administrador
  // =====================================================
  const handleCreateAdmin = async () => {
    const name = prompt("Nombre del nuevo administrador:");
    const email = prompt("Correo electrónico:");
    const password = prompt("Contraseña:");

    if (!name || !email || !password) return alert("Todos los campos son obligatorios.");

    try {
      await axios.post("http://localhost:4000/api/superadmin/admins", {
        name,
        email,
        password,
      });
      setUsers((prev) => [
        ...prev,
        { id: Math.random(), name, email, role: "ADMIN", avatar: "", isActive: true } as User,
      ]);
    } catch (error) {
      console.error(error);
      alert("Error al crear el administrador.");
    }
  };

  // =====================================================
  // 🔹 Editar usuario o admin
  // =====================================================
  const handleEditUser = async (user: User) => {
    const name = prompt("Nuevo nombre:", user.name);
    const email = prompt("Nuevo correo:", user.email);
    const role = prompt("Nuevo rol (USER, HOST, ADMIN):", user.role);

    if (!name || !email || !role) return alert("Los campos no pueden quedar vacíos.");

    try {
      await axios.put(`http://localhost:4000/api/superadmin/users/${user.id}`, {
        name,
        email,
        role,
      });
      setUsers((prev) =>
        prev.map((u) => (u.id === user.id ? { ...u, name, email, role } : u))
      );
    } catch (error) {
      console.error(error);
      alert("Error al actualizar usuario.");
    }
  };

  // =====================================================
  // 🔹 Mostrar modal de confirmación
  // =====================================================
  const openModal = (user: User, action: "activate" | "deactivate") => {
    setSelectedUser(user);
    setModalAction(action);
    setModalOpen(true);
  };

  // =====================================================
  // 🔹 Confirmar activación / desactivación
  // =====================================================
  const confirmAction = async () => {
    if (!selectedUser || !modalAction) return;

    const endpoint =
      modalAction === "deactivate"
        ? `/api/superadmin/users/${selectedUser.id}/deactivate`
        : `/api/superadmin/users/${selectedUser.id}/activate`;

    try {
      await axios.put(`http://localhost:4000${endpoint}`);
      setUsers((prev) =>
        prev.map((u) =>
          u.id === selectedUser.id ? { ...u, isActive: modalAction === "activate" } : u
        )
      );
    } catch (error) {
      console.error(error);
      alert("Error al cambiar el estado del usuario.");
    } finally {
      setModalOpen(false);
      setSelectedUser(null);
      setModalAction(null);
    }
  };

  // =====================================================
  // 🔹 Cancelar modal
  // =====================================================
  const cancelAction = () => {
    setModalOpen(false);
    setSelectedUser(null);
    setModalAction(null);
  };

  if (loading) {
    return <p className="text-center text-gray-500 mt-10">Cargando datos...</p>;
  }

  // =====================================================
  // 🔹 RENDER
  // =====================================================
  return (
    <div className="bg-white shadow-md rounded-2xl p-8 border border-gray-200">
      <h1 className="text-3xl font-bold text-brand-dark mb-8 text-center">
        Panel del Super Administrador
      </h1>

      {/* ================== ADMINISTRADORES ================== */}
      <section className="mb-10">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-semibold text-brand-primary">
            Administradores
          </h2>
          <button
            onClick={handleCreateAdmin}
            className="bg-brand-primary text-white px-4 py-2 rounded-lg hover:bg-brand-primary-dark transition-colors"
          >
            + Crear Administrador
          </button>
        </div>

        <div className="bg-gray-50 rounded-lg border p-4">
          {admins.length > 0 ? (
            <ul className="divide-y divide-gray-200">
              {admins.map((admin) => (
                <li
                  key={admin.id}
                  className={`py-3 flex justify-between items-center ${
                    !admin.isActive ? "opacity-60" : ""
                  }`}
                >
                  <div>
                    <p className="font-medium text-gray-700">{admin.name}</p>
                    <p className="text-sm text-gray-500">{admin.email}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEditUser(admin)}
                      className="bg-yellow-500 text-white px-3 py-1 rounded-lg hover:bg-yellow-600 text-sm"
                    >
                      Editar
                    </button>
                    <button
                      onClick={() =>
                        openModal(admin, admin.isActive ? "deactivate" : "activate")
                      }
                      className={`${
                        admin.isActive
                          ? "bg-gray-500 hover:bg-gray-600"
                          : "bg-green-500 hover:bg-green-600"
                      } text-white px-3 py-1 rounded-lg transition-colors text-sm`}
                    >
                      {admin.isActive ? "Desactivar" : "Activar"}
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-500">No hay administradores registrados.</p>
          )}
        </div>
      </section>

      {/* ================== USUARIOS ================== */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold text-brand-primary mb-4">
          Usuarios Registrados
        </h2>
        <div className="bg-gray-50 rounded-lg border p-4">
          {normalUsers.length > 0 ? (
            <ul className="divide-y divide-gray-200">
              {normalUsers.map((user) => (
                <li
                  key={user.id}
                  className={`py-3 flex justify-between items-center ${
                    !user.isActive ? "opacity-60" : ""
                  }`}
                >
                  <div>
                    <p className="font-medium text-gray-700">{user.name}</p>
                    <p className="text-sm text-gray-500">{user.email}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEditUser(user)}
                      className="bg-yellow-500 text-white px-3 py-1 rounded-lg hover:bg-yellow-600 text-sm"
                    >
                      Editar
                    </button>
                    <button
                      onClick={() =>
                        openModal(user, user.isActive ? "deactivate" : "activate")
                      }
                      className={`${
                        user.isActive
                          ? "bg-gray-500 hover:bg-gray-600"
                          : "bg-green-500 hover:bg-green-600"
                      } text-white px-3 py-1 rounded-lg transition-colors text-sm`}
                    >
                      {user.isActive ? "Desactivar" : "Activar"}
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-500">No hay usuarios registrados.</p>
          )}
        </div>
      </section>

      {/* ================== MODAL DE CONFIRMACIÓN ================== */}
      <ConfirmModal
        isOpen={modalOpen}
        title={
          modalAction === "deactivate"
            ? "Confirmar desactivación"
            : "Confirmar activación"
        }
        message={
          selectedUser
            ? `¿Seguro que deseas ${
                modalAction === "deactivate" ? "desactivar" : "activar"
              } a "${selectedUser.name}"?`
            : ""
        }
        confirmLabel="Confirmar"
        cancelLabel="Cancelar"
        onConfirm={confirmAction}
        onCancel={cancelAction}
      />
    </div>
  );
};

export default SuperAdminDashboardPage;
