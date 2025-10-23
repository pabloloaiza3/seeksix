import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import RatingStars from '../components/RatingStars';
import Modal from '../components/Modal';
import { Role, MAX_ATTENDEES } from '../types';
import ShareButtons from '../components/ShareButtons';
import ReminderBell from '../components/ReminderBell';

const EventDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { findEventById, findUserById, currentUser, registerForEvent } = useAppContext();
  const navigate = useNavigate();
  const [isPaymentModalOpen, setPaymentModalOpen] = useState(false);
  
  const event = findEventById(id!);
  
  if (!event) {
    return <div className="text-center text-red-500">Evento no encontrado.</div>;
  }

  const host = findUserById(event.hostId);
  const isCurrentUserRegistered = currentUser && event.attendees.includes(currentUser.id);
  const isFull = event.attendees.length >= MAX_ATTENDEES;
  const isHost = currentUser && currentUser.id === event.hostId;

  const handleRegistration = () => {
    if (!currentUser) {
        alert('Debes iniciar sesión para registrarte en un evento.');
        navigate('/login');
        return;
    }
    if (event.isPremium) {
      setPaymentModalOpen(true);
    } else {
      registerForEvent(event.id, currentUser.id);
      alert('¡Te has inscrito correctamente!');
    }
  };
  
  const handlePaymentConfirm = () => {
    if (!currentUser) return;
    registerForEvent(event.id, currentUser.id);
    setPaymentModalOpen(false);
    alert('¡Pago confirmado! Tu plaza está reservada.');
  };

  const renderActionButton = () => {
      if (isHost) {
          return <Link to={`/edit-event/${event.id}`} className="w-full text-center bg-brand-secondary hover:bg-brand-secondary-dark text-white font-bold py-3 px-4 rounded-lg transition-colors">Editar mi Evento</Link>;
      }
      if (isCurrentUserRegistered) {
          const now = new Date();
          const eventStartTime = new Date(event.date);
          const joinableTime = new Date(eventStartTime.getTime() - 15 * 60 * 1000); // 15 minutes before
          const eventEndTime = new Date(eventStartTime.getTime() + event.duration * 60 * 1000);

          if (now >= joinableTime && now <= eventEndTime) {
               return <Link to={`/waiting/${event.id}`} className="w-full text-center bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-lg transition-colors animate-pulse">Ingresar a la reunión</Link>;
          }
          return <button disabled className="w-full bg-green-600 text-white font-bold py-3 px-4 rounded-lg cursor-not-allowed">Ya estás inscrito</button>;
      }
      if (isFull) {
          return <button className="w-full bg-yellow-500 hover:bg-yellow-600 text-brand-dark font-bold py-3 px-4 rounded-lg transition-colors">Unirse a la Lista de Espera</button>;
      }
      return <button onClick={handleRegistration} className="w-full bg-brand-primary hover:bg-brand-primary-dark text-white font-bold py-3 px-4 rounded-lg transition-colors">{event.isPremium ? `Reservar mi plaza ($${event.price})` : 'Apuntarme'}</button>;
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <Link to="/" className="inline-flex items-center text-brand-secondary hover:text-brand-primary font-bold py-2 px-4 rounded-lg transition-colors group bg-white shadow-subtle border border-gray-200 hover:border-brand-primary">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 transition-transform group-hover:-translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Volver al Inicio
        </Link>
      </div>
      <div className="bg-white rounded-lg shadow-lifted overflow-hidden border border-gray-200">
        <img src={event.imageUrl} alt={event.title} className="w-full h-64 object-cover" />
        <div className="p-8">
          <div className="flex flex-col md:flex-row justify-between md:items-start">
            <div>
                <p className="text-brand-primary font-semibold">{event.theme}</p>
                <h1 className="text-4xl font-extrabold text-brand-dark mt-2">{event.title}</h1>
            </div>
            <div className="mt-4 md:mt-0 md:text-right">
                <p className="text-xl font-bold text-brand-dark">{new Date(event.date).toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                <p className="text-gray-600">{new Date(event.date).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })} - {event.duration} min</p>
            </div>
          </div>
          
          <div className="mt-6">
            <h2 className="text-2xl font-bold text-brand-dark mb-2">Descripción del Evento</h2>
            <p className="text-gray-600 whitespace-pre-wrap">{event.description}</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
            <div className="bg-gray-100 p-6 rounded-lg">
                <h3 className="text-xl font-bold text-brand-dark mb-4">Anfitrión</h3>
                {host && (
                    <Link to={`/profile/${host.id}`} className="flex items-center space-x-4 group">
                        <img src={host.avatar} alt={host.name} className="w-16 h-16 rounded-full border-2 border-brand-primary group-hover:border-brand-accent transition-colors"/>
                        <div>
                            <p className="text-lg font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">{host.name}</p>
                            <RatingStars rating={host.averageRating} isStatic={true}/>
                        </div>
                    </Link>
                )}
            </div>
            <div className="bg-gray-100 p-6 rounded-lg">
                <h3 className="text-xl font-bold text-brand-dark mb-4">Plazas Disponibles</h3>
                <p className="text-3xl font-bold text-brand-dark">{MAX_ATTENDEES - event.attendees.length} <span className="text-lg font-normal text-gray-500">/ {MAX_ATTENDEES}</span></p>
                <div className="w-full bg-gray-200 rounded-full h-2.5 mt-2">
                    <div className="bg-brand-primary h-2.5 rounded-full" style={{ width: `${(event.attendees.length / MAX_ATTENDEES) * 100}%` }}></div>
                </div>
            </div>
          </div>

          <div className="mt-8 flex items-center space-x-4">
            <div className="flex-grow">
                {renderActionButton()}
            </div>
            {isCurrentUserRegistered && (
                <ReminderBell eventId={event.id} eventTitle={event.title} />
            )}
          </div>

          <ShareButtons event={event} />

        </div>
      </div>
       <Modal isOpen={isPaymentModalOpen} onClose={() => setPaymentModalOpen(false)} title="Confirmar Pago">
        <div className="text-gray-600">
          <p>Estás a punto de reservar tu plaza para el evento premium:</p>
          <p className="font-bold text-brand-dark my-2">{event.title}</p>
          <p>Precio: <span className="font-bold text-brand-primary">${event.price}</span></p>
          <p className="mt-4 text-sm">Esta es una simulación. Al confirmar, tu plaza será reservada.</p>
          <div className="mt-6 flex justify-end space-x-4">
             <button onClick={() => setPaymentModalOpen(false)} className="bg-gray-200 hover:bg-gray-300 text-brand-dark font-bold py-2 px-4 rounded-lg">Cancelar</button>
             <button onClick={handlePaymentConfirm} className="bg-brand-primary hover:bg-brand-primary-dark text-white font-bold py-2 px-4 rounded-lg">Confirmar Pago</button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default EventDetailPage;