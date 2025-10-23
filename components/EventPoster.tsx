import React from 'react';
import { Link } from 'react-router-dom';
import { Event } from '../types';
import { useAppContext } from '../context/AppContext';
import RatingStars from './RatingStars';

interface EventPosterProps {
  event: Event;
}

const EventPoster: React.FC<EventPosterProps> = ({ event }) => {
  const { findUserById } = useAppContext();
  const host = findUserById(event.hostId);

  return (
    <Link to={`/event/${event.id}`} className="block group">
        <div className="bg-white rounded-lg overflow-hidden shadow-subtle hover:shadow-lifted transition-all duration-300 transform hover:-translate-y-2 border border-gray-200">
            <div className="relative">
                <img src={event.imageUrl} alt={event.title} className="w-full h-48 object-cover" />
                <div className="absolute top-2 right-2">
                {event.isPremium ? (
                    <span className="bg-brand-accent text-white text-xs font-bold px-3 py-1 rounded-full">${event.price}</span>
                ) : (
                    <span className="bg-brand-secondary text-white text-xs font-bold px-3 py-1 rounded-full">Gratis</span>
                )}
                </div>
            </div>
            <div className="p-4">
                <p className="text-sm text-brand-primary font-semibold">{event.theme}</p>
                <h3 className="text-xl font-bold text-brand-dark mt-1 truncate group-hover:text-brand-primary transition-colors">{event.title}</h3>
                <p className="text-gray-500 text-sm mt-2">{new Date(event.date).toLocaleString()}</p>
                
                {host && (
                    <div className="flex items-center mt-4 pt-4 border-t border-gray-200">
                        <img src={host.avatar} alt={host.name} className="w-8 h-8 rounded-full mr-3" />
                        <div>
                            <p className="text-sm text-gray-600">{host.name}</p>
                            <RatingStars rating={host.averageRating} isStatic={true} />
                        </div>
                    </div>
                )}
            </div>
        </div>
    </Link>
  );
};

export default EventPoster;