import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import Modal from './Modal';
import TermsModal from './TermsModal';

interface OnboardingModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const OnboardingModal: React.FC<OnboardingModalProps> = ({ isOpen, onClose }) => {
    const { currentUser, upgradeToHost } = useAppContext();
    const [step, setStep] = useState(1); // 1: Initial question, 2: Host terms
    const [termsAccepted, setTermsAccepted] = useState(false);
    const [isTermsModalOpen, setIsTermsModalOpen] = useState(false);

    const handleBecomeHost = () => {
        if (!currentUser) return;
        upgradeToHost(currentUser.id);
        onClose();
    };
    
    const resetAndClose = () => {
        setStep(1);
        setTermsAccepted(false);
        onClose();
    }
    
    const hostTerms = `
**Términos y Condiciones para Anfitriones**

1.  **Responsabilidad del Contenido:** Eres el único responsable del contenido, tema y dinámica de los eventos que organices. El contenido debe ser respetuoso, legal y no infringir los derechos de terceros.
2.  **Calidad de la Moderación:** Te comprometes a moderar activamente tus eventos, asegurando un ambiente seguro, inclusivo y participativo para todos los asistentes.
3.  **Gestión de Pagos:** Para eventos premium, SeekSix procesará los pagos. Recibirás tus ganancias menos una comisión de servicio del 15% en un plazo de 7 días hábiles después del evento.
4.  **Política de Cancelación:** Si cancelas un evento, se reembolsará el 100% a los asistentes. Cancelaciones reiteradas pueden afectar tu reputación y estatus como anfitrión.
5.  **Código de Conducta:** Debes adherirte a los más altos estándares de conducta, tratando a todos los usuarios con respeto y profesionalidad.
    `;

    return (
        <>
            <Modal isOpen={isOpen} onClose={resetAndClose} title={`¡Bienvenido, ${currentUser?.name}!`}>
                {step === 1 && (
                    <div>
                        <p className="text-gray-600 mb-6">Nos alegra tenerte en SeekSix. Aquí puedes unirte a conversaciones fascinantes.</p>
                        <p className="text-gray-600 mb-6 font-semibold">¿Te gustaría también tener la posibilidad de crear y moderar tus propios eventos como Anfitrión?</p>
                        <div className="flex justify-end space-x-4">
                            <button onClick={resetAndClose} className="bg-gray-200 hover:bg-gray-300 text-brand-dark font-bold py-2 px-4 rounded-lg">
                                Quizás más tarde
                            </button>
                            <button onClick={() => setStep(2)} className="bg-brand-primary hover:bg-brand-primary-dark text-white font-bold py-2 px-4 rounded-lg">
                                Sí, ¡cuéntame más!
                            </button>
                        </div>
                    </div>
                )}
                {step === 2 && (
                    <div>
                        <p className="text-gray-600 mb-4">¡Genial! Ser Anfitrión te permite compartir tu pasión y monetizarla. Para asegurar una comunidad de calidad, los anfitriones deben aceptar algunas responsabilidades adicionales.</p>
                        <div className="my-4">
                            <label className="flex items-center">
                                <input 
                                    type="checkbox" 
                                    checked={termsAccepted}
                                    onChange={() => setTermsAccepted(!termsAccepted)}
                                    className="h-5 w-5 rounded border-gray-300 text-brand-primary focus:ring-brand-primary"
                                />
                                <span className="ml-2 text-brand-dark">
                                    Acepto los <button onClick={() => setIsTermsModalOpen(true)} className="text-brand-primary hover:underline font-semibold">Términos y Condiciones para Anfitriones</button>.
                                </span>
                            </label>
                        </div>
                        <div className="flex justify-end space-x-4 mt-6">
                             <button onClick={() => setStep(1)} className="bg-gray-200 hover:bg-gray-300 text-brand-dark font-bold py-2 px-4 rounded-lg">
                                Volver
                            </button>
                            <button onClick={handleBecomeHost} disabled={!termsAccepted} className="bg-brand-accent hover:bg-brand-accent-dark text-white font-bold py-2 px-4 rounded-lg disabled:bg-gray-400 disabled:cursor-not-allowed">
                                Convertirme en Anfitrión
                            </button>
                        </div>
                    </div>
                )}
            </Modal>
            <TermsModal 
                isOpen={isTermsModalOpen} 
                onClose={() => setIsTermsModalOpen(false)} 
                title="Términos para Anfitriones"
                content={hostTerms}
            />
        </>
    );
};

export default OnboardingModal;