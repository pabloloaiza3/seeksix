import React, { createContext, useState, useContext, ReactNode, useEffect, useCallback } from 'react';
import { User, Event, Role, Rating, BlogPost, Testimonial } from '../types';
import { EVENTS, BLOG_POSTS, TESTIMONIALS } from '../constants';

// ============================
// INTERFAZ DEL CONTEXTO
// ============================
interface AppContextType {
  currentUser: User | null;
  users: User[];
  events: Event[];
  blogPosts: BlogPost[];
  testimonials: Testimonial[];
  showOnboardingModal: boolean;
  setShowOnboardingModal: (show: boolean) => void;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  register: (name: string, email: string, password: string) => Promise<User | undefined>;
  updateUserProfile: (userId: string, data: Partial<User>) => void;
  upgradeToHost: (userId: string) => void;
  findUserById: (userId: string) => User | undefined;
  findEventById: (eventId: string) => Event | undefined;
  registerForEvent: (eventId: string, userId: string) => void;
  toggleEventReminder: (eventId: string, userId: string) => void;
  addEvent: (event: Omit<Event, 'id' | 'hostId' | 'attendees'>) => void;
  updateEvent: (event: Event) => void;
  addRating: (rating: Rating) => void;
  addFriend: (userId: string, friendId: string) => void;
  removeFriend: (userId: string, friendId: string) => void;
  banUser: (userId: string, banUntil: string) => void;
  unbanUser: (userId: string) => void;
  changeUserRole: (userId: string, role: Role) => void;
  adminCancelEvent: (eventId: string) => void;
  addTestimonial: (name: string, message: string, avatar?: string, role?: string) => void;
}

// ============================
// CREACIÓN DEL CONTEXTO
// ============================
const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [users, setUsers] = useState<User[]>([]);
  const [events, setEvents] = useState<Event[]>(EVENTS);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [showOnboardingModal, setShowOnboardingModal] = useState(false);
  const [blogPosts] = useState<BlogPost[]>(BLOG_POSTS);
  const [testimonials, setTestimonials] = useState<Testimonial[]>(TESTIMONIALS.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));

  // ============================
  // CARGAR SESIÓN SI EXISTE
  // ============================
  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (stored) {
      setCurrentUser(JSON.parse(stored));
    }
  }, []);

  // ============================
  // REGISTRO REAL CON BACKEND
  // ============================
  const register = async (name: string, email: string, password: string): Promise<User | undefined> => {
    try {
      const res = await fetch("http://localhost:4000/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        alert(data.error || "Error al registrar usuario");
        return;
      }

      setCurrentUser(data);
      localStorage.setItem("user", JSON.stringify(data));
      return data;
    } catch (error) {
      console.error("Error en registro:", error);
    }
  };

  // ============================
  // LOGIN REAL CON BACKEND
  // ============================
  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      const res = await fetch("http://localhost:4000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        alert(data.error || "Correo o contraseña incorrectos");
        return false;
      }

      setCurrentUser(data);
      localStorage.setItem("user", JSON.stringify(data));
      return true;
    } catch (error) {
      console.error("Error en login:", error);
      return false;
    }
  };

  // ============================
  // LOGOUT
  // ============================
  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem("user");
  };

  // ============================
  // FUNCIONES DE PERFIL
  // ============================
  const updateUserProfile = (userId: string, data: Partial<User>) => {
    if (!currentUser) return;
    const updated = { ...currentUser, ...data };
    setCurrentUser(updated);
    localStorage.setItem("user", JSON.stringify(updated));
  };

  const upgradeToHost = (userId: string) => {
    if (currentUser && currentUser.id === userId) {
      const updated = { ...currentUser, role: Role.Host };
      setCurrentUser(updated);
      localStorage.setItem("user", JSON.stringify(updated));
    }
  };

  // ============================
  // FUNCIONES AUXILIARES
  // ============================
  const findUserById = useCallback((userId: string) => {
    return users.find(u => u.id === userId);
  }, [users]);

  const findEventById = useCallback((eventId: string) => {
    return events.find(e => e.id === eventId);
  }, [events]);

  // ============================
  // RESTO (EVENTOS, AMIGOS, ETC)
  // ============================
  const registerForEvent = (eventId: string, userId: string) => {
    setEvents(prev =>
      prev.map(e =>
        e.id === eventId ? { ...e, attendees: [...e.attendees, userId] } : e
      )
    );
  };

  const toggleEventReminder = (eventId: string, userId: string) => {
    if (!currentUser) return;
    const subscribed = currentUser.subscribedEventIds || [];
    const newSubs = subscribed.includes(eventId)
      ? subscribed.filter(id => id !== eventId)
      : [...subscribed, eventId];

    const updated = { ...currentUser, subscribedEventIds: newSubs };
    setCurrentUser(updated);
    localStorage.setItem("user", JSON.stringify(updated));
  };

  const addEvent = (eventData: Omit<Event, 'id' | 'hostId' | 'attendees'>) => {
    if (!currentUser) return;
    const newEvent: Event = {
      ...eventData,
      id: `event-${Date.now()}`,
      hostId: currentUser.id,
      attendees: [],
    };
    setEvents(prev => [newEvent, ...prev]);
  };

  const updateEvent = (updatedEvent: Event) => {
    setEvents(prev => prev.map(e => (e.id === updatedEvent.id ? updatedEvent : e)));
  };

  const addRating = (rating: Rating) => {
    setUsers(prev =>
      prev.map(u => {
        const event = findEventById(rating.eventId);
        if (event && event.hostId === u.id) {
          const newRatings = [...u.ratings, rating];
          const avg = newRatings.reduce((acc, r) => acc + r.stars, 0) / newRatings.length;
          return { ...u, ratings: newRatings, averageRating: avg };
        }
        return u;
      })
    );
  };

  const addFriend = (userId: string, friendId: string) => {
    if (!currentUser) return;
    const updated = { ...currentUser, friendIds: [...(currentUser.friendIds || []), friendId] };
    setCurrentUser(updated);
    localStorage.setItem("user", JSON.stringify(updated));
  };

  const removeFriend = (userId: string, friendId: string) => {
    if (!currentUser) return;
    const updated = { ...currentUser, friendIds: currentUser.friendIds.filter(id => id !== friendId) };
    setCurrentUser(updated);
    localStorage.setItem("user", JSON.stringify(updated));
  };

  const banUser = () => {};
  const unbanUser = () => {};
  const changeUserRole = () => {};
  const adminCancelEvent = () => {};

  const addTestimonial = (name: string, message: string, avatar?: string, role = 'Visitante') => {
    const newT: Testimonial = {
      id: `t-${Date.now()}`,
      name,
      avatar: avatar || `https://picsum.photos/seed/${name}/200`,
      message,
      role,
      date: new Date().toISOString(),
    };
    setTestimonials(prev => [newT, ...prev].slice(0, 3));
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        users,
        events,
        blogPosts,
        testimonials,
        showOnboardingModal,
        setShowOnboardingModal,
        login,
        logout,
        register,
        updateUserProfile,
        upgradeToHost,
        findUserById,
        findEventById,
        registerForEvent,
        toggleEventReminder,
        addEvent,
        updateEvent,
        addRating,
        addFriend,
        removeFriend,
        banUser,
        unbanUser,
        changeUserRole,
        adminCancelEvent,
        addTestimonial,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
