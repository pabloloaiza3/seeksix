import React from 'react';
import Accordion, { AccordionItem } from '../components/Accordion';

const HelpCenterPage: React.FC = () => {
    return (
        <div>
            <div className="text-center mb-12">
                <h1 className="text-5xl font-extrabold text-brand-dark tracking-tight">
                    Centro de <span className="text-brand-accent">Ayuda</span>
                </h1>
                <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-600">
                    ¿Tienes preguntas? Tenemos respuestas. Encuentra aquí todo lo que necesitas saber sobre SeekSix.
                </p>
            </div>

            <div className="max-w-3xl mx-auto">
                <h2 className="text-3xl font-bold text-brand-dark mb-6">Preguntas Frecuentes</h2>
                <Accordion>
                    <AccordionItem title="¿Qué es SeekSix?">
                        SeekSix es una plataforma online diseñada para facilitar conversaciones íntimas y significativas en grupos pequeños. Conectamos a personas con intereses similares a través de eventos virtuales moderados por anfitriones apasionados.
                    </AccordionItem>
                    <AccordionItem title="¿Cómo me uno a un evento?">
                        Simplemente explora los eventos en la página de descubrimiento, elige el que te interese y haz clic en "Apuntarme" o "Reservar mi plaza". Si es un evento premium, se te guiará a través de un proceso de pago simulado.
                    </AccordionItem>
                    <AccordionItem title="¿Cuál es el tamaño máximo de un grupo?">
                        Para garantizar que todos tengan la oportunidad de participar, el tamaño máximo de nuestros eventos es de 6 personas, incluyendo al anfitrión.
                    </AccordionItem>
                    <AccordionItem title="¿Cómo puedo ser anfitrión?">
                        ¡Nos encanta que quieras ser anfitrión! Después de registrarte, te daremos la opción de convertirte en anfitrión. Esto te permitirá crear y monetizar tus propios eventos. Solo tienes que aceptar los Términos y Condiciones para Anfitriones.
                    </AccordionItem>
                     <AccordionItem title="¿Qué pasa si tengo un problema técnico durante un evento?">
                        Recomendamos tener una conexión a internet estable. Si tienes problemas, intenta refrescar la página. Como último recurso, puedes contactar a nuestro soporte técnico, aunque la responsabilidad principal de la gestión del evento recae en el anfitrión.
                    </AccordionItem>
                </Accordion>

                <div id="contact" className="mt-16 bg-white p-8 rounded-lg shadow-subtle border border-gray-200">
                    <h2 className="text-3xl font-bold text-brand-dark mb-4 text-center">¿No encuentras tu respuesta?</h2>
                    <p className="text-center text-gray-600 mb-6">Nuestro equipo de soporte está aquí para ayudarte.</p>
                    <div className="text-center">
                        <a href="mailto:soporte@seeksix.com" className="inline-block bg-brand-primary hover:bg-brand-primary-dark text-white font-bold py-3 px-8 rounded-lg text-lg transition-colors">
                            Contactar por Correo
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HelpCenterPage;