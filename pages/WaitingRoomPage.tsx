import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

const SpinnerIcon = () => (
    <svg className="animate-spin h-12 w-12 text-brand-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
);


const WaitingRoomPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { findEventById } = useAppContext();
    const [countdown, setCountdown] = useState(60);

    const event = findEventById(id!);

    useEffect(() => {
        if (countdown > 0) {
            const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
            return () => clearTimeout(timer);
        } else {
            navigate(`/room/${id}`);
        }
    }, [countdown, navigate, id]);

    return (
        <div className="flex flex-col items-center justify-center text-center h-[calc(100vh-200px)]">
            <div className="bg-white p-12 rounded-lg shadow-lifted border border-gray-200">
                <SpinnerIcon />
                <h1 className="text-3xl font-bold text-brand-dark mt-6">Preparando tu sala...</h1>
                <p className="text-gray-600 mt-2">Estarás dentro en un momento.</p>
                <div className="mt-8">
                    <p className="text-5xl font-mono font-bold text-brand-primary">{countdown}</p>
                    <p className="text-sm text-gray-500">segundos restantes</p>
                </div>
                {event && (
                    <p className="mt-6 text-sm text-gray-500">Ingresando a: <span className="font-semibold">{event.title}</span></p>
                )}
            </div>
        </div>
    );
};

export default WaitingRoomPage;