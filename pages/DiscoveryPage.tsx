import React, { useState, useMemo } from 'react';
import { useAppContext } from '../context/AppContext';
import EventPoster from '../components/EventPoster';
import { THEMES } from '../constants';
import { Event, MAX_ATTENDEES, Role } from '../types';
import FeaturedCarousel from '../components/FeaturedCarousel';
import { Link } from 'react-router-dom';
import RatingStars from '../components/RatingStars';
import TestimonialModal from '../components/TestimonialModal';

const SearchIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-brand-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
);

const UsersIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-brand-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.653-.124-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.653.124-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);

const SmallUsersIcon = ({className}: {className: string}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21v-1a6 6 0 00-1.78-4.125" />
    </svg>
);


const MicrophoneIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-brand-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 11a7 7 0 01-14 0m14 0a7 7 0 11-14 0m14 0v2a7 7 0 01-14 0v-2m14 0h-2m-2 0h-2m-4 0H7m2 11v-5a2 2 0 012-2h2a2 2 0 012 2v5m-6 0h6" />
    </svg>
);

const PrestigeIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-brand-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
    </svg>
);

const MoneyIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-brand-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v.01M12 6v-1h4a2 2 0 012 2v12a2 2 0 01-2 2H8a2 2 0 01-2-2V8a2 2 0 012-2h4z" />
    </svg>
);

const QuoteIcon = () => (
    <svg className="w-10 h-10 text-gray-100 transform -scale-x-100" fill="currentColor" viewBox="0 0 32 32">
        <path d="M9.333 22.667h4l2.667-5.333V8H8v8h4l-2.667 5.333zM20 22.667h4l2.667-5.333V8h-8v8h4l-2.667 5.333z" />
    </svg>
);

const TrophyIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 11l3-3m0 0l3 3m-3-3v8m0-13.5a9 9 0 110 18 9 9 0 010-18zm0 0v1.5m0 15V21" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 11l3-3m0 0l3 3m-3-3v8m-9 4h18" />
    </svg>
);

const StarIconTitle = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-brand-primary" fill="currentColor" viewBox="0 0 20 20">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
);


const ChevronRightIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
    </svg>
);


const DiscoveryPage: React.FC = () => {
  const { events, findUserById, users, testimonials } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [isTestimonialModalOpen, setTestimonialModalOpen] = useState(false);
  const [filters, setFilters] = useState({
    theme: 'all',
    modality: 'all',
    date: 'all',
    minRating: 0,
  });

  const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: name === 'minRating' ? Number(value) : value }));
  };

  const allFilteredEvents = useMemo(() => {
    const now = new Date();
    return events
      .filter(event => new Date(event.date) > now)
      .filter(event => {
        const host = findUserById(event.hostId);
        if (!host) return false;

        const titleMatch = event.title.toLowerCase().includes(searchTerm.toLowerCase());
        const themeMatch = filters.theme === 'all' || event.theme === filters.theme;
        const modalityMatch = filters.modality === 'all' || (filters.modality === 'premium' && event.isPremium) || (filters.modality === 'free' && !event.isPremium);
        const ratingMatch = host.averageRating >= filters.minRating;

        const eventDate = new Date(event.date);
        const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        const endOfWeek = new Date(today);
        endOfWeek.setDate(endOfWeek.getDate() + (6 - today.getDay()) + 1);

        let dateMatch = true;
        if(filters.date === 'today') {
            dateMatch = eventDate >= today && eventDate < tomorrow;
        } else if (filters.date === 'tomorrow') {
            const dayAfterTomorrow = new Date(tomorrow);
            dayAfterTomorrow.setDate(dayAfterTomorrow.getDate() + 1);
            dateMatch = eventDate >= tomorrow && eventDate < dayAfterTomorrow;
        } else if (filters.date === 'weekend') {
            dateMatch = eventDate.getDay() === 6 || eventDate.getDay() === 0;
        }

        return titleMatch && themeMatch && modalityMatch && ratingMatch && dateMatch;
      });
  }, [events, searchTerm, filters, findUserById]);

  const displayedEvents = useMemo(() => {
    return allFilteredEvents.slice(0, 6);
  }, [allFilteredEvents]);

  const rankedEvents = useMemo(() => {
    const upcomingEvents = events.filter(event => new Date(event.date) > new Date());
    return upcomingEvents
        .sort((a, b) => b.attendees.length - a.attendees.length)
        .slice(0, 3);
  }, [events]);

  const topHosts = useMemo(() => {
    return users
        .filter(user => user.role === Role.Host)
        .sort((a, b) => b.averageRating - a.averageRating)
        .slice(0, 4);
  }, [users]);

  const rankColors = [
    'text-brand-primary', // Gold for #1
    'text-gray-400',   // Silver for #2
    'text-amber-700'  // Bronze for #3
  ];

  return (
    <div>
      {/* Page Header */}
      <div className="text-center mb-8">
        <h1 className="text-5xl font-extrabold text-brand-dark tracking-tight">
          Un Tema. un Grupo. <span className="text-brand-accent">Descubre.</span>
        </h1>
        <p className="mt-4 max-w-3xl mx-auto text-xl text-gray-600">
          Un evento virtual para integrarte en tiempo real!
        </p>
      </div>

      {/* Featured Carousel Section */}
      <FeaturedCarousel />

      {/* Filter Section */}
      <div className="bg-white p-6 rounded-lg mb-8 shadow-subtle border border-gray-200">
        <h2 className="text-2xl font-bold text-brand-dark mb-4">Encuentra tu próxima conversación</h2>
        <input
          type="text"
          placeholder="Buscar por título..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          className="w-full bg-gray-50 border border-gray-300 text-brand-dark rounded-md p-3 mb-4 focus:ring-2 focus:ring-brand-primary focus:outline-none"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <select name="theme" value={filters.theme} onChange={handleFilterChange} className="bg-gray-50 border border-gray-300 text-brand-dark rounded-md p-3 focus:ring-2 focus:ring-brand-primary focus:outline-none">
            <option value="all">Todas las temáticas</option>
            {THEMES.map(theme => <option key={theme} value={theme}>{theme}</option>)}
          </select>
          <select name="modality" value={filters.modality} onChange={handleFilterChange} className="bg-gray-50 border border-gray-300 text-brand-dark rounded-md p-3 focus:ring-2 focus:ring-brand-primary focus:outline-none">
            <option value="all">Gratis / Premium</option>
            <option value="free">Gratis</option>
            <option value="premium">Premium</option>
          </select>
          <select name="date" value={filters.date} onChange={handleFilterChange} className="bg-gray-50 border border-gray-300 text-brand-dark rounded-md p-3 focus:ring-2 focus:ring-brand-primary focus:outline-none">
            <option value="all">Cualquier fecha</option>
            <option value="today">Hoy</option>
            <option value="tomorrow">Mañana</option>
            <option value="weekend">Fin de semana</option>
          </select>
          <div>
            <label htmlFor="minRating" className="block text-sm font-medium text-gray-600 mb-1">Ranking mínimo del Host: {filters.minRating}+</label>
            <input type="range" id="minRating" name="minRating" min="0" max="5" step="0.5" value={filters.minRating} onChange={handleFilterChange} className="w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer accent-brand-primary" />
          </div>
        </div>
      </div>

      <div id="events-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {displayedEvents.map(event => (
          <EventPoster key={event.id} event={event} />
        ))}
      </div>
      {displayedEvents.length === 0 && <p className="text-center text-gray-500 col-span-full mt-8">No se encontraron eventos con estos filtros.</p>}

      {allFilteredEvents.length > 6 && (
        <div className="mt-12 text-center">
            <Link 
                to="/events" 
                className="bg-brand-secondary hover:bg-brand-secondary-dark text-white font-bold py-3 px-8 rounded-lg text-lg transition-all duration-300 transform hover:scale-105 shadow-md"
            >
                Ver más eventos
            </Link>
        </div>
      )}

      {/* Ranking of the Week Section */}
      <div className="mt-16">
        <h2 className="text-4xl font-extrabold text-center text-brand-dark mb-4 flex items-center justify-center gap-3">
            <TrophyIcon />
            Ranking de la <span className="text-brand-accent">Semana</span>
        </h2>
        <p className="text-center text-gray-600 text-lg max-w-3xl mx-auto mb-12">
            Los eventos más esperados por la comunidad, ¡no te quedes fuera!
        </p>
        <div className="max-w-4xl mx-auto space-y-4">
            {rankedEvents.map((event, index) => {
                const host = findUserById(event.hostId);
                return (
                    <Link to={`/event/${event.id}`} key={event.id} className="block group">
                        <div className="bg-white rounded-lg shadow-subtle p-4 border border-gray-200 transition-all duration-300 hover:shadow-lifted hover:border-brand-primary flex items-center gap-6 transform hover:-translate-y-1">
                            <div className={`text-6xl font-black ${rankColors[index]}`}>
                                #{index + 1}
                            </div>
                            <img src={event.imageUrl} alt={event.title} className="w-24 h-24 object-cover rounded-md flex-shrink-0"/>
                            <div className="flex-grow">
                                <h3 className="text-xl font-bold text-brand-dark group-hover:text-brand-primary transition-colors">{event.title}</h3>
                                <p className="text-sm text-gray-500">por {host?.name || 'Anfitrión Desconocido'}</p>
                                <div className="flex items-center text-sm text-brand-secondary font-bold mt-2">
                                    <SmallUsersIcon className="h-4 w-4 mr-1"/>
                                    <span>{event.attendees.length} / {MAX_ATTENDEES} inscritos</span>
                                </div>
                            </div>
                            <div className="text-brand-primary group-hover:text-brand-accent transition-colors opacity-0 group-hover:opacity-100 transform -translate-x-4 group-hover:translate-x-0 duration-300">
                                <ChevronRightIcon />
                            </div>
                        </div>
                    </Link>
                )
            })}
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="mt-16">
        <div className="flex flex-col sm:flex-row justify-center items-center text-center mb-12 gap-4">
            <h2 className="text-4xl font-extrabold text-brand-dark">
                Experiencias que <span className="text-brand-accent">Conectan</span>
            </h2>
            <button 
                onClick={() => setTestimonialModalOpen(true)} 
                className="bg-brand-primary/10 hover:bg-brand-primary/20 text-brand-primary font-bold py-2 px-4 rounded-lg transition-colors text-sm transform hover:scale-105"
            >
                + Añadir la tuya
            </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map(testimonial => (
                 <div key={testimonial.id} className="bg-white p-8 rounded-lg shadow-subtle border border-gray-200 flex flex-col">
                    <QuoteIcon />
                    <p className="text-gray-600 italic mt-4 flex-grow">"{testimonial.message}"</p>
                    <div className="flex items-center mt-6 pt-6 border-t border-gray-200">
                        <img src={testimonial.avatar} alt={testimonial.name} className="w-12 h-12 rounded-full mr-4"/>
                        <div>
                            <p className="font-bold text-brand-dark">{testimonial.name}</p>
                            <p className="text-sm text-brand-secondary">{testimonial.role}</p>
                        </div>
                    </div>
                </div>
            ))}
        </div>
      </div>


      {/* How It Works Section */}
      <div className="mt-16 bg-white p-12 rounded-lg shadow-lifted border border-gray-200">
        <h2 className="text-4xl font-extrabold text-center text-brand-dark mb-12">
          ¿Cómo funciona Seek<span className="text-brand-accent">Six</span>?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          {/* Step 1 */}
          <div className="flex flex-col items-center">
            <div className="bg-brand-primary/10 p-6 rounded-full mb-4 inline-flex items-center justify-center">
              <SearchIcon />
            </div>
            <h3 className="text-2xl font-bold text-brand-dark mb-2">1. Explora y Descubre</h3>
            <p className="text-gray-600">Navega entre eventos únicos por temática y encuentra conversaciones que realmente te apasionen.</p>
          </div>
          {/* Step 2 */}
          <div className="flex flex-col items-center">
            <div className="bg-brand-primary/10 p-6 rounded-full mb-4 inline-flex items-center justify-center">
              <UsersIcon />
            </div>
            <h3 className="text-2xl font-bold text-brand-dark mb-2">2. Únete y Conecta</h3>
            <p className="text-gray-600">Reserva tu plaza y prepárate para una experiencia íntima en un grupo reducido de hasta 6 personas.</p>
          </div>
          {/* Step 3 */}
          <div className="flex flex-col items-center">
            <div className="bg-brand-primary/10 p-6 rounded-full mb-4 inline-flex items-center justify-center">
              <MicrophoneIcon />
            </div>
            <h3 className="text-2xl font-bold text-brand-dark mb-2">3. Participa y Comparte</h3>
            <p className="text-gray-600">Disfruta de una conversación moderada donde todos tienen su espacio para hablar y ser escuchados.</p>
          </div>
        </div>
      </div>

      {/* Become a Host Section */}
      <div className="mt-16 bg-gray-100 p-12 rounded-lg shadow-subtle border border-gray-200">
        <h2 className="text-4xl font-extrabold text-center text-brand-dark mb-4">
          ¿Quieres ser Anfitrión en Seek<span className="text-brand-accent">Six</span>?
        </h2>
        <p className="text-center text-gray-600 text-lg max-w-3xl mx-auto mb-12">
            Comparte tu conocimiento, modera conversaciones fascinantes y obtén recompensas por ello.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-center">
          {/* Step 1 */}
          <div className="flex flex-col items-center">
            <div className="bg-white p-6 rounded-full mb-4 inline-flex items-center justify-center shadow-subtle">
              <PrestigeIcon />
            </div>
            <h3 className="text-2xl font-bold text-brand-dark mb-2">Gana Prestigio</h3>
            <p className="text-gray-600">Construye tu reputación con cada evento. Las buenas valoraciones de los asistentes te ayudarán a destacar y atraer más público.</p>
          </div>
          {/* Step 2 */}
          <div className="flex flex-col items-center">
            <div className="bg-white p-6 rounded-full mb-4 inline-flex items-center justify-center shadow-subtle">
              <MoneyIcon />
            </div>
            <h3 className="text-2xl font-bold text-brand-dark mb-2">Monetiza tu Pasión</h3>
            <p className="text-gray-600">Ofrece eventos premium de pago y convierte tu habilidad para moderar y tu conocimiento en una fuente de ingresos.</p>
          </div>
        </div>
        <div className="mt-12 text-center">
            <Link to="/create-event" className="bg-brand-primary hover:bg-brand-primary-dark text-white font-bold py-4 px-10 rounded-lg text-lg transition-all duration-300 transform hover:scale-105 shadow-xl">
                Comienza a crear tu primer evento
            </Link>
        </div>
      </div>

      {/* Top Hosts of the Week Section */}
      <div className="mt-16">
        <h2 className="text-4xl font-extrabold text-center text-brand-dark mb-4 flex items-center justify-center gap-3">
            <StarIconTitle />
            Anfitriones <span className="text-brand-accent">Destacados</span>
        </h2>
        <p className="text-center text-gray-600 text-lg max-w-3xl mx-auto mb-12">
            Conoce a los anfitriones mejor valorados por nuestra comunidad. ¡Sus próximos eventos te esperan!
        </p>
        <div className="flex overflow-x-auto space-x-8 pb-8 -mx-4 px-4">
            {topHosts.map(host => {
                const hostedEventsCount = events.filter(e => e.hostId === host.id).length;
                return (
                    <div key={host.id} className="flex-shrink-0 w-72 bg-white rounded-lg shadow-subtle p-6 border border-gray-200 text-center flex flex-col items-center transform transition-transform hover:-translate-y-2">
                        <img src={host.avatar} alt={host.name} className="w-24 h-24 rounded-full border-4 border-brand-primary mb-4"/>
                        <h3 className="text-xl font-bold text-brand-dark">{host.name}</h3>
                        <div className="my-2">
                            <RatingStars rating={host.averageRating} isStatic={true} />
                        </div>
                        <p className="text-sm text-gray-500 mb-4">{hostedEventsCount} eventos organizados</p>
                        <Link to={`/profile/${host.id}`} className="mt-auto bg-brand-primary/10 hover:bg-brand-primary/20 text-brand-primary font-bold py-2 px-6 rounded-full transition-colors w-full">
                            Ver Perfil
                        </Link>
                    </div>
                );
            })}
        </div>
      </div>
      <TestimonialModal isOpen={isTestimonialModalOpen} onClose={() => setTestimonialModalOpen(false)} />
    </div>
  );
};

export default DiscoveryPage;