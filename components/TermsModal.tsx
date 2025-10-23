import React from 'react';
import Modal from './Modal';

interface TermsModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  content: string;
}

const TermsModal: React.FC<TermsModalProps> = ({ isOpen, onClose, title, content }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title}>
      <div className="max-h-96 overflow-y-auto pr-4">
        <pre className="whitespace-pre-wrap font-sans text-sm text-gray-600">{content}</pre>
      </div>
      <div className="mt-6 text-right">
        <button onClick={onClose} className="bg-brand-primary hover:bg-indigo-700 text-white font-bold py-2 px-6 rounded-lg">
          Entendido
        </button>
      </div>
    </Modal>
  );
};

export default TermsModal;
