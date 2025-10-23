import React, { useState, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';
import { Role } from '../types';
import Modal from './Modal';

interface TestimonialModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const TestimonialModal: React.FC<TestimonialModalProps> = ({ isOpen, onClose }) => {
    const { currentUser, addTestimonial } = useAppContext();
    const [name, setName] = useState('');
    const [message, setMessage] = useState('');

    useEffect(() => {
        if (currentUser) {
            setName(currentUser.name);
        } else {
            setName('');
        }
        setMessage(''); // Reset message when modal opens/user changes
    }, [isOpen, currentUser]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!message.trim() || !name.trim()) {
            alert('Por favor, completa tu nombre y tu mensaje.');
            return;
        }

        const role = currentUser 
            ? (currentUser.role === Role.Host ? 'Anfitrión' : 'Asistente') 
            : 'Visitante';
        
        addTestimonial(name, message, currentUser?.avatar, role);
        onClose();
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Comparte tu Experiencia">
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label htmlFor="testimonial-name" className="block text-sm font-medium text-gray-700">Tu Nombre</label>
                    <input
                        type="text"
                        id="testimonial-name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        disabled={!!currentUser}
                        required
                        className="mt-1 block w-full bg-gray-50 border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-brand-primary focus:border-brand-primary disabled:bg-gray-200"
                    />
                </div>
                <div>
                    <label htmlFor="testimonial-message" className="block text-sm font-medium text-gray-700">Tu Mensaje</label>
                    <textarea
                        id="testimonial-message"
                        rows={5}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        required
                        placeholder="¿Qué es lo que más te ha gustado de SeekSix?"
                        className="mt-1 block w-full bg-gray-50 border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-brand-primary focus:border-brand-primary"
                    />
                </div>
                <div className="flex justify-end pt-2">
                    <button type="submit" className="bg-brand-primary hover:bg-indigo-700 text-white font-bold py-2 px-6 rounded-lg transition-colors">
                        Enviar Testimonio
                    </button>
                </div>
            </form>
        </Modal>
    );
};

export default TestimonialModal;
