import React, { useState, useMemo } from 'react';
import { useAppContext } from '../context/AppContext';
import EventPoster from '../components/EventPoster';
import { THEMES } from '../constants';
import { Link } from 'react-router-dom';

const Pagination: React.FC<{ eventsPerPage: number, totalEvents: number, paginate: (pageNumber: number) => void, currentPage: number }> = ({ eventsPerPage, totalEvents, paginate, currentPage }) => {
    const pageNumbers = [];
    for (let i = 1; i <= Math.ceil(totalEvents / eventsPerPage); i++) {
        pageNumbers.push(i);
    }

    if (pageNumbers.length <= 1) return null;

    return (
        <nav className="mt-12 flex justify-center">
            <ul className="inline-flex items-center -space-x-px">
                {pageNumbers.map(number => (
                    <li key={number}>
                        <button
                            onClick={() => paginate(number)}
                            className={`py-2 px-4 leading-tight border ${
                                currentPage === number
                                    ? 'bg-brand-primary text-white border-brand-primary'
                                    : 'bg-white text-gray-500 border-gray-300 hover:bg-gray-100 hover:text-gray-700'
                            } first:rounded-l-lg last:rounded-r-lg`}
                        >
                            {number}
                        </button>
                    </li>
                ))}
            </ul>
        </nav>
    );
};


const AllEventsPage: React.FC = () => {
    const { events, findUserById } = useAppContext();
    const [searchTerm, setSearchTerm] = useState('');
    const [filters, setFilters] = useState({
        theme: 'all',
        modality: 'all',
        date: 'all',
        minRating: 0,
    });
    const [currentPage, setCurrentPage] = useState(1);
    const [eventsPerPage] = useState(9);

    const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>) => {
        const { name, value } = e.target;
        setFilters(prev => ({ ...prev, [name]: name === 'minRating' ? Number(value) : value }));
        setCurrentPage(1); // Reset to first page on filter change
    };

    const filteredEvents = useMemo(() => {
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

                let dateMatch = true;
                if (filters.date === 'today') {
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

    // Get current events for pagination
    const indexOfLastEvent = currentPage * eventsPerPage;
    const indexOfFirstEvent = indexOfLastEvent - eventsPerPage;
    const currentEvents = filteredEvents.slice(indexOfFirstEvent, indexOfLastEvent);

    // Change page
    const paginate = (pageNumber: number) => setCurrentPage(pageNumber);

    return (
        <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-4xl font-extrabold text-brand-dark">Todos los Eventos</h1>
                <Link to="/" className="inline-flex items-center text-brand-secondary hover:text-brand-primary font-bold py-2 px-4 rounded-lg transition-colors group bg-white shadow-subtle border border-gray-200 hover:border-brand-primary">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 transition-transform group-hover:-translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                    Volver al Inicio
                </Link>
            </div>

            {/* Filter Section */}
            <div className="bg-white p-6 rounded-lg mb-8 shadow-subtle border border-gray-200">
                <h2 className="text-2xl font-bold text-brand-dark mb-4">Encuentra tu próxima conversación</h2>
                <input
                    type="text"
                    placeholder="Buscar por título..."
                    value={searchTerm}
                    onChange={e => { setSearchTerm(e.target.value); setCurrentPage(1); }}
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

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {currentEvents.map(event => (
                    <EventPoster key={event.id} event={event} />
                ))}
            </div>

            {filteredEvents.length === 0 && (
                <p className="text-center text-gray-500 col-span-full mt-8">No se encontraron eventos con estos filtros.</p>
            )}

            <Pagination
                eventsPerPage={eventsPerPage}
                totalEvents={filteredEvents.length}
                paginate={paginate}
                currentPage={currentPage}
            />
        </div>
    );
};

export default AllEventsPage;
