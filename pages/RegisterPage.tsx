import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import TermsModal from '../components/TermsModal';

const RegisterPage: React.FC = () => {
  const { register } = useAppContext();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [isTermsModalOpen, setIsTermsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  // ==============================
  // MANEJO DE CAMBIOS EN INPUTS
  // ==============================
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // ==============================
  // FUNCIÓN DE REGISTRO REAL
  // ==============================
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validaciones previas al envío
    if (formData.password !== formData.confirmPassword) {
      setError('Las contraseñas no coinciden.');
      return;
    }
    if (!termsAccepted) {
      setError('Debes aceptar los Términos y Condiciones para registrarte.');
      return;
    }

    setLoading(true);

    try {
      // Llamada real al backend (AppContext)
      const user = await register(formData.name, formData.email, formData.password);

      if (user) {
        // Si se creó correctamente, redirige al home
        navigate('/');
      } else {
        setError('Error al crear la cuenta. Intenta nuevamente.');
      }
    } catch (err: any) {
      console.error('Error en registro:', err);
      setError('Hubo un problema al registrarte. Intenta más tarde.');
    } finally {
      setLoading(false);
    }
  };

  // ==============================
  // TEXTO DE TÉRMINOS Y CONDICIONES
  // ==============================
  const generalTerms = `
**Términos y Condiciones Generales de SeekSix**

Fecha de última actualización: ${new Date().toLocaleDateString()}

Bienvenido a SeekSix. Al registrarte y utilizar nuestra plataforma, aceptas cumplir con los siguientes términos:

1. **Elegibilidad:** Debes tener al menos 18 años para crear una cuenta.
2. **Conducta del Usuario:** Te comprometes a interactuar de manera respetuosa con todos los miembros de la comunidad. No se tolerará el acoso ni ningún tipo de comportamiento abusivo.
3. **Uso de la Cuenta:** Eres responsable de mantener la confidencialidad de tu contraseña.
4. **Contenido:** No puedes publicar contenido ilegal o que infrinja derechos de terceros.
5. **Limitación de Responsabilidad:** SeekSix actúa como plataforma de conexión, no se hace responsable de las interacciones entre usuarios.
6. **Modificaciones:** Podremos actualizar estos términos en cualquier momento.
`;

  // ==============================
  // RENDERIZADO DE LA PÁGINA
  // ==============================
  return (
    <>
      <div className="max-w-md mx-auto mt-10">
        <div className="bg-white p-8 rounded-lg shadow-lifted border border-gray-200">
          <h1 className="text-3xl font-extrabold text-center text-brand-dark mb-6">
            Crea tu Cuenta
          </h1>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Nombre */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-600 mb-1">
                Nombre Completo
              </label>
              <input
                type="text"
                name="name"
                id="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full bg-gray-50 border border-gray-300 text-brand-dark rounded-md p-3"
              />
            </div>

            {/* Correo */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-600 mb-1">
                Correo Electrónico
              </label>
              <input
                type="email"
                name="email"
                id="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full bg-gray-50 border border-gray-300 text-brand-dark rounded-md p-3"
              />
            </div>

            {/* Contraseña */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-600 mb-1">
                Contraseña
              </label>
              <input
                type="password"
                name="password"
                id="password"
                value={formData.password}
                onChange={handleChange}
                required
                minLength={6}
                className="w-full bg-gray-50 border border-gray-300 text-brand-dark rounded-md p-3"
              />
            </div>

            {/* Confirmar contraseña */}
            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-600 mb-1">
                Confirmar Contraseña
              </label>
              <input
                type="password"
                name="confirmPassword"
                id="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
                className="w-full bg-gray-50 border border-gray-300 text-brand-dark rounded-md p-3"
              />
            </div>

            {/* Checkbox Términos */}
            <div className="pt-2">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={termsAccepted}
                  onChange={() => setTermsAccepted(!termsAccepted)}
                  className="h-5 w-5 rounded border-gray-300 text-brand-primary focus:ring-brand-primary"
                />
                <span className="ml-2 text-sm text-brand-dark">
                  He leído y acepto los{' '}
                  <button
                    type="button"
                    onClick={() => setIsTermsModalOpen(true)}
                    className="text-brand-primary hover:underline font-semibold"
                  >
                    Términos y Condiciones
                  </button>.
                </span>
              </label>
            </div>

            {/* Mensajes de error */}
            {error && <p className="text-red-500 text-sm pt-2">{error}</p>}

            {/* Botón principal */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className={`w-full ${
                  loading ? 'bg-gray-400' : 'bg-brand-primary hover:bg-brand-primary-dark'
                } text-white font-bold py-3 px-4 rounded-lg transition-colors text-lg`}
              >
                {loading ? 'Creando cuenta...' : 'Crear Cuenta'}
              </button>
            </div>
          </form>

          <p className="text-center text-gray-600 mt-6">
            ¿Ya tienes una cuenta?{' '}
            <Link to="/login" className="font-semibold text-brand-primary hover:underline">
              Inicia sesión
            </Link>
          </p>
        </div>
      </div>

      {/* Modal de Términos */}
      <TermsModal
        isOpen={isTermsModalOpen}
        onClose={() => setIsTermsModalOpen(false)}
        title="Términos y Condiciones"
        content={generalTerms}
      />
    </>
  );
};

export default RegisterPage;
