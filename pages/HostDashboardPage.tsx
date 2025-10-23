import React, { useMemo, useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { Event, Role, User } from '../types';
import RatingStars from '../components/RatingStars';
import Modal from '../components/Modal';

const HostDashboardPage: React.FC = () => {
  const { currentUser, events, findUserById, updateEvent, addRating } = useAppContext();
  const navigate = useNavigate();
  const [selectedEventForRating, setSelectedEventForRating] = useState<Event | null>(null);

  useEffect(() => {
    if (!currentUser) {
      navigate('/login');
    }
  }, [currentUser, navigate]);

  const { upcomingEvents, pastEvents } = useMemo(() => {
    if (!currentUser || currentUser.role !== Role.Host) return { upcomingEvents: [], pastEvents: [] };
    const hostEvents = events.filter(e => e.hostId === currentUser.id);
    const now = new Date();
    return {
      upcomingEvents: hostEvents.filter(e => new Date(e.date) >= now).sort((a,b) => new Date(a.date).getTime() - new Date(b.date).getTime()),
      pastEvents: hostEvents.filter(e => new Date(e.date) < now).sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime()),
    };
  }, [events, currentUser]);

  const cancelEvent = (eventId: string) => {
    if(window.confirm('¿Estás seguro de que quieres cancelar este evento? Se notificará a los inscritos.')) {
        // In a real app, this would be a state change e.g. status: 'cancelled'
        alert(`Evento ${eventId} cancelado. Notificaciones enviadas.`);
    }
  }

  const [isEvaluationModalOpen, setEvaluationModalOpen] = useState(false);
  const [selectedPastEvent, setSelectedPastEvent] = useState<Event | null>(null);

  const openEvaluationModal = (event: Event) => {
    setSelectedPastEvent(event);
    setEvaluationModalOpen(true);
  }

  // GUEST functionality for rating
  const guestEvents = useMemo(() => {
    if (!currentUser) return [];
    const now = new Date();
    const myEvents = events.filter(e => e.attendees.includes(currentUser.id) && new Date(e.date) < now);
    
    // Filter out events the user has already rated
    const ratedEventIds: string[] = [];
    events.forEach(event => {
        const host = findUserById(event.hostId);
        if (host) {
            host.ratings.forEach(rating => {
                if (rating.guestId === currentUser.id) {
                    ratedEventIds.push(rating.eventId);
                }
            });
        }
    });

    return myEvents.filter(e => !ratedEventIds.includes(e.id));
  }, [events, currentUser, findUserById]);
  
  const handleRateSubmit = (rating: number) => {
    if (selectedEventForRating && currentUser) {
      addRating({
        eventId: selectedEventForRating.id,
        guestId: currentUser.id,
        stars: rating,
        comment: `Rating for ${selectedEventForRating.title}`
      });
      setSelectedEventForRating(null);
    }
  };


  if (!currentUser) {
    return null; // or a loading spinner, as the useEffect will redirect
  }
  
  if (currentUser.role === Role.Host) {
    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold mb-6 text-brand-dark">Mis Eventos Pasados</h1>
            {guestEvents.length > 0 ? (
                <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-subtle">
                    <h2 className="text-xl font-bold mb-4 text-brand-primary">Eventos pendientes de evaluación</h2>
                    <p className="text-gray-500 mb-4">Tu feedback es esencial para mantener la calidad de los anfitriones. Por favor, evalúa tu experiencia.</p>
                    <ul className="space-y-4">
                        {guestEvents.map(event => (
                            <li key={event.id} className="bg-gray-50 p-4 rounded-lg flex justify-between items-center">
                                <div>
                                    <p className="font-bold text-brand-dark">{event.title}</p>
                                    <p className="text-sm text-gray-500">Finalizó el {new Date(event.date).toLocaleDateString()}</p>
                                </div>
                                <button onClick={() => setSelectedEventForRating(event)} className="bg-brand-primary hover:bg-brand-primary-dark text-white font-bold py-2 px-4 rounded-lg">Evaluar</button>
                            </li>
                        ))}
                    </ul>
                </div>
            ) : (
                <p className="text-gray-500">No tienes eventos pasados para evaluar en este momento.</p>
            )}
             <Modal isOpen={!!selectedEventForRating} onClose={() => setSelectedEventForRating(null)} title={`Evalúa a ${findUserById(selectedEventForRating?.hostId || '')?.name}`}>
                 <div className="flex flex-col items-center">
                    <p className="text-gray-600 mb-4 text-center">¿Cómo fue la moderación en "{selectedEventForRating?.title}"?</p>
                    <RatingStars rating={0} onRate={handleRateSubmit} size="lg" />
                 </div>
            </Modal>
        </div>
    )
  }

  // HOST dashboard
  return (
    <div>
      <h1 className="text-4xl font-bold mb-8 text-brand-dark">Panel de Host</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-subtle">
            <h2 className="text-sm font-bold text-gray-500 uppercase">Ranking Promedio</h2>
            <div className="flex items-baseline space-x-2 mt-2">
                <p className="text-4xl font-extrabold text-brand-dark">{currentUser.averageRating.toFixed(1)}</p>
                <RatingStars rating={currentUser.averageRating} isStatic={true} size="md" />
            </div>
        </div>
         <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-subtle">
            <h2 className="text-sm font-bold text-gray-500 uppercase">Ingresos Totales</h2>
            <p className="text-4xl font-extrabold text-brand-dark mt-2">${currentUser.earnings.toFixed(2)}</p>
        </div>
         <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-subtle">
            <h2 className="text-sm font-bold text-gray-500 uppercase">Eventos Próximos</h2>
            <p className="text-4xl font-extrabold text-brand-dark mt-2">{upcomingEvents.length}</p>
        </div>
      </div>

      <div className="space-y-8">
        <div>
          <h2 className="text-2xl font-bold mb-4 text-brand-dark">Próximos Eventos</h2>
          {upcomingEvents.length > 0 ? (
            <div className="bg-white rounded-lg p-6 border border-gray-200 space-y-4 shadow-subtle">
                {upcomingEvents.map(event => (
                    <div key={event.id} className="bg-gray-50 p-4 rounded-lg">
                        <div className="flex flex-col sm:flex-row justify-between sm:items-center">
                            <div>
                                <h3 className="text-xl font-bold text-brand-dark">{event.title}</h3>
                                <p className="text-gray-500">{new Date(event.date).toLocaleString()}</p>
                                <p className="text-sm text-brand-secondary font-bold">{event.attendees.length} / 6 inscritos</p>
                            </div>
                            <div className="flex space-x-2 mt-4 sm:mt-0">
                                <Link to={`/room/${event.id}`} className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg">Ir a la Sala</Link>
                                <Link to={`/edit-event/${event.id}`} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg">Editar</Link>
                                <button onClick={() => cancelEvent(event.id)} className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg">Cancelar</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
          ) : <p className="text-gray-500">No tienes eventos próximos. <Link to="/create-event" className="text-brand-primary hover:underline">¡Crea uno ahora!</Link></p>}
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-4 text-brand-dark">Eventos Pasados</h2>
           {pastEvents.length > 0 ? (
            <div className="bg-white rounded-lg p-6 border border-gray-200 space-y-4 shadow-subtle">
              {pastEvents.map(event => (
                  <div key={event.id} className="bg-gray-50 p-4 rounded-lg flex justify-between items-center">
                      <div>
                          <h3 className="text-xl font-bold text-brand-dark">{event.title}</h3>
                          <p className="text-gray-500">{new Date(event.date).toLocaleDateString()}</p>
                      </div>
                      <button onClick={() => openEvaluationModal(event)} className="bg-brand-secondary hover:bg-brand-secondary-dark text-white font-bold py-2 px-4 rounded-lg">Ver Evaluaciones</button>
                  </div>
              ))}
            </div>
           ) : <p className="text-gray-500">Aún no has finalizado ningún evento.</p>}
        </div>
      </div>
      <Modal isOpen={isEvaluationModalOpen} onClose={() => setEvaluationModalOpen(false)} title={`Evaluaciones para "${selectedPastEvent?.title}"`}>
          {currentUser.ratings.filter(r => r.eventId === selectedPastEvent?.id).length > 0 ? (
            <ul className="space-y-4 max-h-96 overflow-y-auto">
                {currentUser.ratings.filter(r => r.eventId === selectedPastEvent?.id).map((rating, index) => (
                    <li key={index} className="bg-gray-100 p-3 rounded-lg">
                        <div className="flex items-center justify-between">
                            <p className="text-gray-600">Invitado: {findUserById(rating.guestId)?.name}</p>
                            <RatingStars rating={rating.stars} isStatic={true} />
                        </div>
                        {rating.comment && <p className="text-sm text-gray-500 mt-2 italic">"{rating.comment}"</p>}
                    </li>
                ))}
            </ul>
          ) : (
            <p className="text-gray-500">Este evento aún no ha recibido evaluaciones.</p>
          )}
      </Modal>
    </div>
  );
};

export default HostDashboardPage;