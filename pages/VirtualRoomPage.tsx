import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { User, Role } from '../types';

interface Participant extends User {
  isMuted: boolean;
  isSpeaking: boolean;
}

const Timer: React.FC<{ seconds: number }> = ({ seconds }) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return <div className="text-2xl font-mono bg-brand-accent text-white px-4 py-2 rounded-lg">{`${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`}</div>
}

const VirtualRoomPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { findEventById, findUserById, currentUser } = useAppContext();
  const navigate = useNavigate();
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [activeSpeaker, setActiveSpeaker] = useState<string | null>(null);
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes per turn

  const event = findEventById(id!);

  useEffect(() => {
    if (!currentUser) {
      navigate('/login');
    }
  }, [currentUser, navigate]);

  useEffect(() => {
    if (event) {
      const host = findUserById(event.hostId);
      const attendees = event.attendees.map(uid => findUserById(uid)).filter(u => u) as User[];
      const allUsers = host ? [host, ...attendees] : attendees;
      setParticipants(allUsers.map((u, index) => ({
        ...u,
        isMuted: true,
        isSpeaking: index === 0,
      })));
      setActiveSpeaker(allUsers[0]?.id);
    }
  }, [event, findUserById]);
  
  useEffect(() => {
    if (timeLeft > 0) {
        const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
        return () => clearTimeout(timer);
    }
  }, [timeLeft]);

  const toggleMute = (userId: string) => {
      setParticipants(p => p.map(user => user.id === userId ? {...user, isMuted: !user.isMuted} : user));
  }
  
  const passTurn = (userId: string) => {
      setParticipants(p => p.map(user => ({...user, isSpeaking: user.id === userId})));
      setActiveSpeaker(userId);
      setTimeLeft(300); // Reset timer
  }

  const kickUser = (userId: string) => {
      if(window.confirm(`¿Estás seguro de que quieres expulsar a ${findUserById(userId)?.name}?`)) {
          setParticipants(p => p.filter(user => user.id !== userId));
      }
  }
  
  const mainSpeaker = participants.find(p => p.id === activeSpeaker);

  if (!event || !currentUser) return <div>Cargando sala...</div>;

  return (
    <div className="flex flex-col lg:flex-row h-[calc(100vh-120px)] gap-6">
      {/* Main Area */}
      <div className="flex-grow flex flex-col bg-slate-800 rounded-lg p-4 border border-slate-700">
        <div className="flex justify-between items-center mb-4">
            <h1 className="text-2xl font-bold text-white">{event.title}</h1>
            <Timer seconds={timeLeft} />
        </div>
        <div className="flex-grow bg-slate-900 rounded-lg relative flex items-center justify-center">
            {mainSpeaker ? (
                <>
                <img src={mainSpeaker.avatar} alt={mainSpeaker.name} className="max-w-full max-h-full object-contain rounded-lg"/>
                <div className="absolute bottom-4 left-4 bg-black/50 text-white px-3 py-1 rounded-lg">{mainSpeaker.name} {mainSpeaker.id === event.hostId && '(Host)'}</div>
                </>
            ) : (
                <p className="text-gray-400">Esperando al orador principal...</p>
            )}
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mt-2">
            {participants.filter(p => p.id !== activeSpeaker).map(p => (
                <div key={p.id} className="relative aspect-video bg-slate-700 rounded-lg flex items-center justify-center">
                    <img src={p.avatar} alt={p.name} className="w-full h-full object-cover rounded-lg opacity-80" />
                    <div className="absolute bottom-1 left-1 bg-black/50 text-white text-xs px-2 py-0.5 rounded">{p.name}</div>
                    {p.isMuted && <div className="absolute top-1 right-1 bg-red-600 p-1 rounded-full"><svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 text-white" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M7 4a3 3 0 016 0v4a3 3 0 11-6 0V4zm4 10.93A7.001 7.001 0 0017 8h-1a6 6 0 11-5.445-5.916l.953.345A5 5 0 0011 8v2.93zM9 15.07A7.001 7.001 0 003 8H2a8 8 0 1014 0h-1a7 7 0 00-7 7.07z" clipRule="evenodd" /></svg></div>}
                </div>
            ))}
        </div>
      </div>
      
      {/* Sidebar */}
      <div className="w-full lg:w-80 flex-shrink-0 bg-slate-800 rounded-lg p-4 border border-slate-700">
        <h2 className="text-xl font-bold text-white mb-4">Participantes ({participants.length})</h2>
        <ul className="space-y-3">
            {participants.map(p => (
                <li key={p.id} className={`p-3 rounded-lg flex items-center justify-between ${p.id === activeSpeaker ? 'bg-brand-primary/30' : 'bg-slate-700'}`}>
                    <div className="flex items-center space-x-3">
                        <img src={p.avatar} alt={p.name} className="w-10 h-10 rounded-full"/>
                        <div>
                            <p className="font-semibold text-white">{p.name}</p>
                            {p.id === event.hostId && <p className="text-xs text-brand-accent">Host</p>}
                        </div>
                    </div>
                    {currentUser.role === Role.Host && currentUser.id !== p.id && (
                        <div className="flex space-x-1">
                            <button title="Ceder la palabra" onClick={() => passTurn(p.id)} className="p-2 hover:bg-slate-700 rounded-full"><svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor"><path d="M10 2a6 6 0 00-6 6v3.586l-1.707-1.707A1 1 0 00.879 11.293l3.5 3.5a1 1 0 001.414 0l3.5-3.5A1 1 0 007.95 9.88L6.242 11.586V8a4 4 0 118 0v3.586l-1.707-1.707A1 1 0 0010.879 11.293l3.5 3.5a1 1 0 001.414 0l3.5-3.5a1 1 0 00-1.242-1.554L16.243 11.586V8a6 6 0 00-6-6z" /></svg></button>
                            <button title="Silenciar" onClick={() => toggleMute(p.id)} className="p-2 hover:bg-slate-700 rounded-full"><svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 ${p.isMuted ? 'text-yellow-400' : 'text-gray-400'}`} viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M7 4a3 3 0 016 0v4a3 3 0 11-6 0V4zm4 10.93A7.001 7.001 0 0017 8h-1a6 6 0 11-5.445-5.916l.953.345A5 5 0 0011 8v2.93zM9 15.07A7.001 7.001 0 003 8H2a8 8 0 1014 0h-1a7 7 0 00-7 7.07z" clipRule="evenodd" /></svg></button>
                            <button title="Expulsar" onClick={() => kickUser(p.id)} className="p-2 hover:bg-slate-700 rounded-full"><svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-500" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" /></svg></button>
                        </div>
                    )}
                </li>
            ))}
        </ul>
      </div>
    </div>
  );
};

export default VirtualRoomPage;