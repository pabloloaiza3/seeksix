import React from 'react';
import Tabs from '../components/Tabs';

const LegalPage: React.FC = () => {
    const termsContent = (
        <div className="prose max-w-none text-gray-600">
            <h2>Términos y Condiciones Generales de SeekSix</h2>
            <p><strong>Fecha de última actualización:</strong> {new Date().toLocaleDateString()}</p>
            <p>Bienvenido a SeekSix. Al registrarte y utilizar nuestra plataforma, aceptas cumplir con los siguientes términos:</p>
            <ol>
                <li><strong>Elegibilidad:</strong> Debes tener al menos 18 años para crear una cuenta.</li>
                <li><strong>Conducta del Usuario:</strong> Te comprometes a interactuar de manera respetuosa con todos los miembros de la comunidad. No se tolerará el acoso, discurso de odio o cualquier forma de comportamiento disruptivo.</li>
                <li><strong>Uso de la Cuenta:</strong> Eres responsable de mantener la confidencialidad de tu contraseña y de todas las actividades que ocurran en tu cuenta.</li>
                <li><strong>Contenido:</strong> No puedes publicar contenido ilegal, difamatorio o que infrinja los derechos de propiedad intelectual de otros.</li>
                <li><strong>Limitación de Responsabilidad:</strong> SeekSix es una plataforma de conexión. No somos responsables de las interacciones entre usuarios ni del contenido de los eventos.</li>
                <li><strong>Modificaciones:</strong> Nos reservamos el derecho de modificar estos términos en cualquier momento. Se te notificará de los cambios importantes.</li>
            </ol>
        </div>
    );

    const privacyContent = (
         <div className="prose max-w-none text-gray-600">
            <h2>Política de Privacidad</h2>
            <p><strong>Fecha de última actualización:</strong> {new Date().toLocaleDateString()}</p>
            <p>En SeekSix, tu privacidad es nuestra prioridad. Esta política explica qué información recopilamos y cómo la usamos.</p>
            <ol>
                <li><strong>Información que Recopilamos:</strong> Recopilamos la información que nos proporcionas directamente, como tu nombre, correo electrónico y contraseña al registrarte. También recopilamos datos sobre los eventos a los que asistes.</li>
                <li><strong>Uso de la Información:</strong> Usamos tu información para operar y mejorar nuestros servicios, personalizar tu experiencia, comunicarnos contigo y garantizar la seguridad de nuestra plataforma.</li>
                <li><strong>Compartir Información:</strong> No compartimos tu información personal con terceros, excepto cuando es necesario para proporcionar nuestros servicios (por ejemplo, procesadores de pago) o si la ley lo exige.</li>
                <li><strong>Cookies:</strong> Utilizamos cookies para mantener tu sesión iniciada y mejorar la funcionalidad del sitio.</li>
                <li><strong>Tus Derechos:</strong> Tienes derecho a acceder, corregir o eliminar tu información personal. Puedes gestionar la mayoría de estos datos desde la página de Ajustes de tu cuenta.</li>
            </ol>
        </div>
    );

    const tabs = [
        { label: 'Términos de Servicio', content: termsContent },
        { label: 'Política de Privacidad', content: privacyContent },
    ];

    return (
        <div className="max-w-4xl mx-auto bg-white p-8 md:p-12 rounded-lg shadow-lifted border border-gray-200">
            <h1 className="text-4xl font-extrabold text-brand-dark text-center mb-8">
                Información <span className="text-brand-accent">Legal</span>
            </h1>
            <Tabs tabs={tabs} />
        </div>
    );
};

export default LegalPage;