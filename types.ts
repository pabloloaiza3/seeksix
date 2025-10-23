// =============================================================
// 🔹 ENUM DE ROLES — DEBE COINCIDIR CON LOS DEL BACKEND (schema.prisma)
// =============================================================
export enum Role {
  User = "USER",
  Host = "HOST",
  Admin = "ADMIN",
  SuperAdmin = "SUPERADMIN",
}

// =============================================================
// 🔹 INTERFAZ DE USUARIO (User)
// =============================================================
export interface User {
  id: number;                    // Prisma usa Int autoincremental
  name: string;
  email: string;
  password?: string;             // No se usa en frontend directamente
  avatar?: string;               // Imagen del usuario
  role: Role;                    // Rol del usuario
  ratings?: Rating[];            // Opcional: reseñas recibidas
  averageRating?: number;        // Promedio de reseñas
  earnings?: number;             // Para anfitriones
  needsOnboarding?: boolean;     // Onboarding pendiente
  subscribedEventIds?: string[]; // IDs de eventos a los que está suscrito
  friendIds?: string[];          // IDs de amigos
  bannedUntil?: string | null;   // Si tiene bloqueo temporal
  isActive: boolean;             // ✅ NUEVA PROPIEDAD: indica si puede acceder al sistema
  createdAt?: string;            // Fecha de creación (opcional)
}

// =============================================================
// 🔹 INTERFAZ DE EVENTOS
// =============================================================
export interface Event {
  id: string;
  title: string;
  theme: string;
  description: string;
  imageUrl: string;
  date: string;
  duration: number;
  isPremium: boolean;
  price?: number;
  hostId: string;
  attendees: string[];
}

// =============================================================
// 🔹 INTERFAZ DE CALIFICACIÓN
// =============================================================
export interface Rating {
  eventId: string;
  guestId: string;
  stars: number;
  comment?: string;
}

// =============================================================
// 🔹 INTERFAZ DE BLOG
// =============================================================
export interface BlogPost {
  slug: string;
  title: string;
  authorId: string;
  date: string;
  excerpt: string;
  content: string;
  imageUrl: string;
}

// =============================================================
// 🔹 INTERFAZ DE TESTIMONIO
// =============================================================
export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  message: string;
  date: string;
}

// =============================================================
// 🔹 CONSTANTES
// =============================================================
export const MAX_ATTENDEES = 6;
