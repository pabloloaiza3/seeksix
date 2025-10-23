import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import RatingStars from '../components/RatingStars';
import { Role } from '../types';

const ProfilePage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const { findUserById, events, currentUser, addFriend, removeFriend } = useAppContext();

    const user = findUserById(id!);

    if (!user) {
        return <div className="text-center text-red-500">Usuario no encontrado.</div>;
    }

    const hostEvents = user.role === Role.Host ? events.filter(event => event.hostId === user.id && new Date(event.date) > new Date()) : [];
    
    const isFriend = currentUser?.friendIds.includes(user.id);
    const isOwnProfile = currentUser?.id === user.id;

    const handleAddFriend = () => {
        if (currentUser) {
            addFriend(currentUser.id, user.id);
        }
    };

    const handleRemoveFriend = () => {
        if (currentUser) {
            removeFriend(currentUser.id, user.id);
        }
    };

    return (
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lifted p-8 border border-gray-200">
            <div className="flex flex-col md:flex-row items-center md:items-start md:space-x-8">
                <img src={user.avatar} alt={user.name} className="w-40 h-40 rounded-full border-4 border-brand-primary"/>
                <div className="text-center md:text-left mt-6 md:mt-0 flex-grow">
                    <h1 className="text-4xl font-extrabold text-brand-dark">{user.name}</h1>
                    <span className={`mt-2 inline-block px-3 py-1 text-sm font-semibold rounded-full ${user.role === Role.Host ? 'bg-brand-primary text-white' : 'bg-gray-200 text-gray-700'}`}>
                        {user.role === Role.Host ? 'Anfitrión' : 'Invitado'}
                    </span>
                    {user.role === Role.Host && (
                        <div className="mt-4">
                            <RatingStars rating={user.averageRating} isStatic={true} size="md"/>
                            <p className="text-gray-500 mt-2">Basado en {user.ratings.length} evaluaciones.</p>
                        </div>
                    )}
                </div>
                {currentUser && !isOwnProfile && (
                     <div className="mt-6 md:mt-0">
                        {isFriend ? (
                            <button onClick={handleRemoveFriend} className="bg-gray-200 hover:bg-gray-300 text-brand-dark font-bold py-2 px-6 rounded-lg transition-colors">
                                Eliminar Amigo
                            </button>
                        ) : (
                            <button onClick={handleAddFriend} className="bg-brand-primary hover:bg-brand-primary-dark text-white font-bold py-2 px-6 rounded-lg transition-colors">
                                Añadir Amigo
                            </button>
                        )}
                    </div>
                )}
            </div>

            {user.role === Role.Host && (
                <div className="mt-12">
                    <h2 className="text-2xl font-bold text-brand-dark mb-4">Próximos Eventos de {user.name}</h2>
                    {hostEvents.length > 0 ? (
                        <div className="space-y-4">
                            {hostEvents.map(event => (
                                <Link to={`/event/${event.id}`} key={event.id} className="block bg-gray-50 p-4 rounded-lg hover:bg-gray-100 transition-colors">
                                    <div className="flex justify-between items-center">
                                        <div>
                                            <h3 className="font-bold text-lg text-brand-dark">{event.title}</h3>
                                            <p className="text-sm text-gray-500">{new Date(event.date).toLocaleString()}</p>
                                        </div>
                                        <span className="text-brand-primary font-bold">Ver Detalles &rarr;</span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    ) : (
                        <p className="text-gray-500">Este anfitrión no tiene eventos próximos publicados.</p>
                    )}
                </div>
            )}
        </div>
    );
}

export default ProfilePage;