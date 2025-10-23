import React from 'react';
import { useAppContext } from '../context/AppContext';

const BellIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
    </svg>
);

const BellIconSolid: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
        <path d="M10 2a6 6 0 00-6 6v3.586l-1.707 1.707A1 1 0 003.586 15h12.828a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
    </svg>
);


interface ReminderBellProps {
    eventId: string;
    eventTitle: string;
}

const ReminderBell: React.FC<ReminderBellProps> = ({ eventId, eventTitle }) => {
    const { currentUser, toggleEventReminder } = useAppContext();

    if (!currentUser) return null;

    const isSubscribed = currentUser.subscribedEventIds.includes(eventId);

    const handleToggle = () => {
        toggleEventReminder(eventId, currentUser.id);
        if (!isSubscribed) {
            alert(`¡Recordatorios activados! Recibirás un correo a ${currentUser.email} 1 día, 12 horas y 1 hora antes de "${eventTitle}".`);
        } else {
            alert(`Recordatorios desactivados para "${eventTitle}".`);
        }
    };

    return (
        <button
            onClick={handleToggle}
            title={isSubscribed ? 'Desactivar recordatorios' : 'Activar recordatorios'}
            className={`p-3 rounded-lg transition-all duration-300 transform hover:scale-110 ${
                isSubscribed ? 'bg-brand-accent/20 text-brand-accent' : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
            }`}
        >
            {isSubscribed 
                ? <BellIconSolid className="w-6 h-6" /> 
                : <BellIcon className="w-6 h-6" />
            }
        </button>
    );
};

export default ReminderBell;