import React from 'react';

const TeamMemberCard = ({ name, role, avatar }: { name: string, role: string, avatar: string }) => (
    <div className="text-center">
        <img className="mx-auto h-32 w-32 rounded-full" src={avatar} alt={name} />
        <h3 className="mt-4 text-xl font-bold text-brand-dark">{name}</h3>
        <p className="mt-1 text-brand-secondary">{role}</p>
    </div>
);

const AboutPage: React.FC = () => {
    return (
        <div className="bg-white rounded-lg shadow-lifted p-8 md:p-12 border border-gray-200">
            <div className="text-center">
                <h1 className="text-5xl font-extrabold text-brand-dark tracking-tight">
                    Nuestra Misión es <span className="text-brand-accent">Conectar</span>
                </h1>
                <p className="mt-6 max-w-3xl mx-auto text-xl text-gray-600">
                    En un mundo digital saturado de ruido, creemos en el poder de las conversaciones auténticas. SeekSix nació de la idea de que la tecnología debería acercarnos, no aislarnos. Creamos un espacio para diálogos significativos, donde cada voz importa y cada conexión es real.
                </p>
            </div>

            <div className="mt-16">
                <h2 className="text-4xl font-bold text-center text-brand-dark mb-12">El Equipo Detrás de la Conversación</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
                    <TeamMemberCard name="Alejandro Cruz" role="Co-Fundador & CEO" avatar="https://picsum.photos/seed/alejandro/200" />
                    <TeamMemberCard name="Beatriz Solano" role="Co-Fundadora & CTO" avatar="https://picsum.photos/seed/beatriz/200" />
                    <TeamMemberCard name="Carlos Diaz" role="Diseñador Principal UX/UI" avatar="https://picsum.photos/seed/carlos/200" />
                    <TeamMemberCard name="Diana Fuentes" role="Directora de Comunidad" avatar="https://picsum.photos/seed/diana/200" />
                </div>
            </div>

            <div id="carreras" className="mt-20 text-center bg-gray-100 p-12 rounded-lg">
                 <h2 className="text-3xl font-bold text-brand-dark">¿Quieres unirte a nosotros?</h2>
                 <p className="mt-4 max-w-2xl mx-auto text-gray-600">
                    Estamos buscando personas apasionadas por la comunicación y la tecnología para ayudarnos a crecer. Si crees que encajas, ¡nos encantaría saber de ti!
                </p>
                <a href="mailto:carreras@seeksix.com" className="mt-8 inline-block bg-brand-primary hover:bg-brand-primary-dark text-white font-bold py-3 px-8 rounded-lg text-lg transition-colors">
                    Ver Puestos Abiertos
                </a>
            </div>
        </div>
    );
};

export default AboutPage;