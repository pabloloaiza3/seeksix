import React, { useState, useMemo } from 'react';
import { useAppContext } from '../context/AppContext';
import { User, Role, Event } from '../types';
import Tabs from '../components/Tabs';
import Modal from '../components/Modal';
import { Link } from 'react-router-dom';

const UsersIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21v-1a6 6 0 00-1.78-4.125" /></svg>
);
const HostIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
);
const EventsIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
);
const MoneyIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v.01M12 6v-1h4a2 2 0 012 2v12a2 2 0 01-2 2H8a2 2 0 01-2-2V8a2 2 0 012-2h4z" /></svg>
);

const StatCard = ({ title, value, icon, color }: { title: string; value: string | number; icon: React.ReactNode; color: string }) => (
    <div className={`p-6 rounded-lg shadow-md flex items-center space-x-4 ${color}`}>
        <div className="flex-shrink-0">{icon}</div>
        <div>
            <p className="text-sm font-medium text-white/80 uppercase">{title}</p>
            <p className="text-3xl font-bold text-white">{value}</p>
        </div>
    </div>
);

const AdminDashboardPage: React.FC = () => {
    const { currentUser, users, events, banUser, unbanUser, changeUserRole, adminCancelEvent, findUserById } = useAppContext();
    const [userToBan, setUserToBan] = useState<User | null>(null);
    const [userToChangeRole, setUserToChangeRole] = useState<User | null>(null);
    const [newRole, setNewRole] = useState<Role>(Role.User);
    const [banUntilDate, setBanUntilDate] = useState(new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]);

    const stats = useMemo(() => {
        const totalUsers = users.length;
        const totalHosts = users.filter(u => u.role === Role.Host).length;
        const totalAdmins = users.filter(u => u.role === Role.Admin || u.role === Role.SuperAdmin).length;
        const totalEvents = events.length;
        const platformFee = events
            .filter(e => e.isPremium && new Date(e.date) < new Date())
            .reduce((acc, event) => acc + (event.price || 0) * event.attendees.length, 0) * 0.15;

        return { totalUsers, totalHosts, totalAdmins, totalEvents, platformFee };
    }, [users, events]);

    const handleBanUser = () => {
        if (userToBan && banUntilDate) {
            banUser(userToBan.id, new Date(banUntilDate).toISOString());
            setUserToBan(null);
        }
    };
    
    const handleChangeRole = () => {
        if (userToChangeRole) {
            changeUserRole(userToChangeRole.id, newRole);
            setUserToChangeRole(null);
        }
    }

    const openChangeRoleModal = (user: User) => {
        setNewRole(user.role);
        setUserToChangeRole(user);
    }
    
    const handleAdminCancelEvent = (eventId: string) => {
        if (window.confirm('¿Estás seguro de que quieres cancelar este evento? Esta acción no se puede deshacer.')) {
            adminCancelEvent(eventId);
        }
    };

    const statsTab = (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard title="Usuarios Totales" value={stats.totalUsers} icon={<UsersIcon />} color="bg-brand-secondary" />
            <StatCard title="Anfitriones" value={stats.totalHosts} icon={<HostIcon />} color="bg-brand-primary" />
            <StatCard title="Eventos Activos" value={stats.totalEvents} icon={<EventsIcon />} color="bg-brand-accent" />
            <StatCard title="Ganancia Plataforma" value={`$${stats.platformFee.toFixed(2)}`} icon={<MoneyIcon />} color="bg-slate-500" />
        </div>
    );
    
    const usersTab = (
        <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                    <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Usuario</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Rol</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Estado</th>
                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Acciones</th>
                    </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                    {users.map(user => {
                        const isBanned = user.bannedUntil && new Date(user.bannedUntil) > new Date();
                        const canManageUser = currentUser && (
                            (currentUser.role === Role.SuperAdmin && user.id !== currentUser.id) ||
                            (currentUser.role === Role.Admin && user.role !== Role.Admin && user.role !== Role.SuperAdmin)
                        );

                        return (
                        <tr key={user.id}>
                            <td className="px-6 py-4 whitespace-nowrap">
                                <div className="flex items-center">
                                    <img className="h-10 w-10 rounded-full" src={user.avatar} alt={user.name} />
                                    <div className="ml-4">
                                        <div className="text-sm font-medium text-gray-900">{user.name}</div>
                                        <div className="text-sm text-gray-500">{user.email}</div>
                                    </div>
                                </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                    user.role === Role.SuperAdmin ? 'bg-amber-100 text-amber-800' :
                                    user.role === Role.Admin ? 'bg-slate-200 text-slate-800' :
                                    user.role === Role.Host ? 'bg-yellow-100 text-yellow-800' :
                                    'bg-gray-100 text-gray-800'
                                }`}>{user.role}</span>
                            </td>
                             <td className="px-6 py-4 whitespace-nowrap">
                                {isBanned ? (
                                    <span className="text-sm text-red-600">Suspendido hasta {new Date(user.bannedUntil!).toLocaleDateString()}</span>
                                ) : (
                                    <span className="text-sm text-green-600">Activo</span>
                                )}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                {canManageUser && (
                                    <div className="flex justify-end items-center space-x-2">
                                        {isBanned ? (
                                            <button onClick={() => unbanUser(user.id)} className="text-green-600 hover:text-green-900">Quitar Susp.</button>
                                        ) : (
                                            <button onClick={() => setUserToBan(user)} className="text-red-600 hover:text-red-900">Suspender</button>
                                        )}
                                        <button onClick={() => openChangeRoleModal(user)} className="text-indigo-600 hover:text-indigo-900">Cambiar Rol</button>
                                    </div>
                                )}
                            </td>
                        </tr>
                    )})}
                </tbody>
            </table>
        </div>
    );

    const eventsTab = (
        <div className="overflow-x-auto">
             <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                    <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Evento</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Anfitrión</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Fecha</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Inscritos</th>
                         <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Acción</th>
                    </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                    {events.map(event => {
                        const host = findUserById(event.hostId);
                        return(
                        <tr key={event.id}>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                <Link to={`/event/${event.id}`} className="hover:text-brand-primary">{event.title}</Link>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{host?.name || 'N/A'}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{new Date(event.date).toLocaleString()}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{event.attendees.length} / 6</td>
                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                <button onClick={() => handleAdminCancelEvent(event.id)} className="text-red-600 hover:text-red-900">Cancelar Evento</button>
                            </td>
                        </tr>
                    )})}
                </tbody>
            </table>
        </div>
    );
    
    const tabs = [
        { label: 'Estadísticas', content: statsTab },
        { label: 'Gestionar Usuarios', content: usersTab },
        { label: 'Gestionar Eventos', content: eventsTab },
    ];

    return (
        <div className="max-w-7xl mx-auto">
            <h1 className="text-4xl font-extrabold text-brand-dark mb-8">Panel de Administrador</h1>
            <div className="bg-white p-8 rounded-lg shadow-lifted border border-gray-200">
                <Tabs tabs={tabs} />
            </div>
            <Modal isOpen={!!userToBan} onClose={() => setUserToBan(null)} title={`Suspender a ${userToBan?.name}`}>
                <div className="space-y-4">
                    <p>Selecciona hasta qué fecha quieres suspender a este usuario. No podrá iniciar sesión hasta que pase esta fecha.</p>
                    <div>
                        <label htmlFor="banDate" className="block text-sm font-medium text-gray-700">Suspender hasta</label>
                        <input
                            type="date"
                            id="banDate"
                            value={banUntilDate}
                            onChange={(e) => setBanUntilDate(e.target.value)}
                            className="mt-1 block w-full bg-gray-50 border border-gray-300 rounded-md shadow-sm py-2 px-3"
                        />
                    </div>
                    <div className="flex justify-end space-x-3 pt-4">
                        <button onClick={() => setUserToBan(null)} className="bg-gray-200 hover:bg-gray-300 text-brand-dark font-bold py-2 px-4 rounded-lg">Cancelar</button>
                        <button onClick={handleBanUser} className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg">Confirmar Suspensión</button>
                    </div>
                </div>
            </Modal>
             <Modal isOpen={!!userToChangeRole} onClose={() => setUserToChangeRole(null)} title={`Cambiar rol de ${userToChangeRole?.name}`}>
                <div className="space-y-4">
                    <p>Selecciona el nuevo rol para este usuario.</p>
                    <div>
                        <label htmlFor="roleSelect" className="block text-sm font-medium text-gray-700">Nuevo Rol</label>
                        <select
                            id="roleSelect"
                            value={newRole}
                            onChange={(e) => setNewRole(e.target.value as Role)}
                            className="mt-1 block w-full bg-gray-50 border border-gray-300 rounded-md shadow-sm py-2 px-3"
                        >
                            <option value={Role.User}>Guest</option>
                            <option value={Role.Host}>Host</option>
                            {currentUser?.role === Role.SuperAdmin && <option value={Role.Admin}>Admin</option>}
                        </select>
                    </div>
                    <div className="flex justify-end space-x-3 pt-4">
                        <button onClick={() => setUserToChangeRole(null)} className="bg-gray-200 hover:bg-gray-300 text-brand-dark font-bold py-2 px-4 rounded-lg">Cancelar</button>
                        <button onClick={handleChangeRole} className="bg-brand-primary hover:bg-brand-primary-dark text-white font-bold py-2 px-4 rounded-lg">Confirmar Cambio</button>
                    </div>
                </div>
            </Modal>
        </div>
    );
};

export default AdminDashboardPage;