import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import Tabs from '../components/Tabs';
import { Event, User } from '../types';
import { Link } from 'react-router-dom';

const SettingsPage: React.FC = () => {
    const { currentUser, updateUserProfile, events, findUserById, removeFriend } = useAppContext();
    const [profileData, setProfileData] = useState({
        name: currentUser?.name || '',
        avatar: currentUser?.avatar || '',
    });
    const [passwordData, setPasswordData] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
    });

    if (!currentUser) {
        return null; // Should be redirected by a protected route
    }

    const handleProfileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setProfileData({ ...profileData, [e.target.name]: e.target.value });
    };

    const handleProfileSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (currentUser) {
            updateUserProfile(currentUser.id, { name: profileData.name, avatar: profileData.avatar });
            alert('Perfil actualizado con éxito.');
        }
    };

    const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setPasswordData({ ...passwordData, [e.target.name]: e.target.value });
    };
    
    const handlePasswordSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (passwordData.newPassword !== passwordData.confirmPassword) {
            alert('Las nuevas contraseñas no coinciden.');
            return;
        }
        if (currentUser?.password !== passwordData.currentPassword) {
            alert('La contraseña actual es incorrecta.');
            return;
        }
        if (currentUser) {
            updateUserProfile(currentUser.id, { password: passwordData.newPassword });
            alert('Contraseña actualizada con éxito.');
            setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
        }
    };
    
    const premiumEventsHistory = events.filter(e => e.isPremium && e.attendees.includes(currentUser?.id || ''));
    
    const friends = currentUser.friendIds.map(id => findUserById(id)).filter((u): u is User => !!u);

    const profileTab = (
        <form onSubmit={handleProfileSubmit} className="space-y-6 max-w-lg">
            <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">Nombre</label>
                <input type="text" name="name" id="name" value={profileData.name} onChange={handleProfileChange} className="mt-1 block w-full bg-gray-50 border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-brand-primary focus:border-brand-primary"/>
            </div>
             <div>
                <label htmlFor="avatar" className="block text-sm font-medium text-gray-700">URL del Avatar</label>
                <div className="mt-1 flex items-center space-x-4">
                    <img src={profileData.avatar} alt="Avatar actual" className="w-16 h-16 rounded-full"/>
                    <input type="text" name="avatar" id="avatar" value={profileData.avatar} onChange={handleProfileChange} className="block w-full bg-gray-50 border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-brand-primary focus:border-brand-primary"/>
                </div>
            </div>
            <div className="pt-2">
                <button type="submit" className="bg-brand-primary hover:bg-brand-primary-dark text-white font-bold py-2 px-6 rounded-lg">Guardar Cambios</button>
            </div>
        </form>
    );

    const securityTab = (
        <form onSubmit={handlePasswordSubmit} className="space-y-6 max-w-lg">
            <div>
                <label htmlFor="currentPassword">Contraseña Actual</label>
                <input type="password" name="currentPassword" id="currentPassword" value={passwordData.currentPassword} onChange={handlePasswordChange} required className="mt-1 block w-full bg-gray-50 border border-gray-300 rounded-md shadow-sm py-2 px-3"/>
            </div>
            <div>
                <label htmlFor="newPassword">Nueva Contraseña</label>
                <input type="password" name="newPassword" id="newPassword" value={passwordData.newPassword} onChange={handlePasswordChange} required className="mt-1 block w-full bg-gray-50 border border-gray-300 rounded-md shadow-sm py-2 px-3"/>
            </div>
             <div>
                <label htmlFor="confirmPassword">Confirmar Nueva Contraseña</label>
                <input type="password" name="confirmPassword" id="confirmPassword" value={passwordData.confirmPassword} onChange={handlePasswordChange} required className="mt-1 block w-full bg-gray-50 border border-gray-300 rounded-md shadow-sm py-2 px-3"/>
            </div>
            <div className="pt-2">
                <button type="submit" className="bg-brand-primary hover:bg-brand-primary-dark text-white font-bold py-2 px-6 rounded-lg">Cambiar Contraseña</button>
            </div>
        </form>
    );

    const notificationsTab = (
        <div className="space-y-6 max-w-lg">
            <p className="text-gray-600">Gestiona cómo te notificamos sobre tus eventos.</p>
            <div className="flex items-center justify-between bg-gray-50 p-4 rounded-lg border">
                <p className="font-medium text-gray-800">Recordatorios de eventos por correo</p>
                <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" defaultChecked className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-primary"></div>
                </label>
            </div>
        </div>
    );
    
    const billingTab = (
        <div className="space-y-4 max-w-lg">
            <p className="text-gray-600">Aquí puedes ver tu historial de compras de eventos premium.</p>
            {premiumEventsHistory.length > 0 ? (
                 <div className="border rounded-lg overflow-hidden">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fecha</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Evento</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Precio</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {premiumEventsHistory.map((event: Event) => (
                                <tr key={event.id}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{new Date(event.date).toLocaleDateString()}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{event.title}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${event.price?.toFixed(2)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            ) : (
                <p className="text-gray-500 italic">No has comprado ningún evento premium.</p>
            )}
        </div>
    );

    const friendsTab = (
        <div className="space-y-4 max-w-2xl">
            <p className="text-gray-600">Aquí puedes ver y gestionar tu lista de amigos.</p>
            {friends.length > 0 ? (
                <ul className="space-y-3">
                    {friends.map(friend => (
                        <li key={friend.id} className="flex items-center justify-between bg-gray-50 p-3 rounded-lg border">
                            <Link to={`/profile/${friend.id}`} className="flex items-center space-x-4 group">
                                <img src={friend.avatar} alt={friend.name} className="w-12 h-12 rounded-full"/>
                                <span className="font-semibold text-brand-dark group-hover:text-brand-primary">{friend.name}</span>
                            </Link>
                            <button 
                                onClick={() => removeFriend(currentUser.id, friend.id)}
                                className="bg-gray-200 hover:bg-red-500 hover:text-white text-gray-600 font-bold py-2 px-4 rounded-lg transition-colors text-sm"
                            >
                                Eliminar
                            </button>
                        </li>
                    ))}
                </ul>
            ) : (
                <p className="text-gray-500 italic">Aún no has añadido a ningún amigo. ¡Participa en eventos para conocer gente!</p>
            )}
        </div>
    );

    const tabs = [
        { label: 'Perfil', content: profileTab },
        { label: 'Amigos', content: friendsTab },
        { label: 'Seguridad', content: securityTab },
        { label: 'Notificaciones', content: notificationsTab },
        { label: 'Facturación', content: billingTab },
    ];

    return (
        <div className="max-w-4xl mx-auto bg-white p-8 rounded-lg shadow-lifted border border-gray-200">
             <h1 className="text-4xl font-extrabold text-brand-dark mb-8">
                Ajustes de <span className="text-brand-accent">Cuenta</span>
            </h1>
            <Tabs tabs={tabs} />
        </div>
    );
};

export default SettingsPage;