import React, { useState } from 'react';
import { Event } from '../types';

const TwitterIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
);

const FacebookIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M9 8h-3v4h3v12h5V12h3.642L18 8h-4V6.333c0-1.091.646-1.333 1.145-1.333h2.855V0H14.19C10.244 0 9 2.163 9 5.254z" />
    </svg>
);

const WhatsAppIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.894 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.886-.001 2.267.655 4.398 1.908 6.166l-.287 1.043z" />
    </svg>
);

const CopyIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
    </svg>
);

const CheckIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
);

interface ShareButtonsProps {
  event: Event;
}

const ShareButtons: React.FC<ShareButtonsProps> = ({ event }) => {
  const [copied, setCopied] = useState(false);
  const pageUrl = window.location.href;
  const shareText = `¡No te pierdas este evento en SeekSix: "${event.title}"!`;

  const encodedUrl = encodeURIComponent(pageUrl);
  const encodedText = encodeURIComponent(shareText);

  const socialLinks = [
    {
      name: 'Twitter',
      url: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedText}`,
      icon: <TwitterIcon />,
      color: 'hover:bg-gray-800'
    },
    {
      name: 'Facebook',
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      icon: <FacebookIcon />,
      color: 'hover:bg-blue-800'
    },
    {
      name: 'WhatsApp',
      url: `https://api.whatsapp.com/send?text=${encodedText}%20${encodedUrl}`,
      icon: <WhatsAppIcon />,
      color: 'hover:bg-green-500'
    }
  ];

  const handleCopyLink = () => {
    navigator.clipboard.writeText(pageUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000); // Reset after 2 seconds
    }, (err) => {
      console.error('No se pudo copiar el texto: ', err);
    });
  };

  return (
    <div className="mt-8 pt-6 border-t border-gray-200 text-center">
        <h3 className="text-lg font-bold text-brand-dark mb-4">¡Corre la voz!</h3>
        <div className="flex justify-center items-center space-x-3 sm:space-x-4">
            {socialLinks.map(link => (
                <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`Compartir en ${link.name}`}
                    className={`w-12 h-12 flex items-center justify-center bg-gray-100 text-brand-dark rounded-full transition-all duration-300 ${link.color} hover:text-white transform hover:scale-110`}
                >
                    {link.icon}
                </a>
            ))}
            <button
                onClick={handleCopyLink}
                title="Copiar enlace"
                className="w-12 h-12 flex items-center justify-center bg-gray-100 text-brand-dark rounded-full transition-all duration-300 hover:bg-brand-secondary hover:text-white transform hover:scale-110"
            >
                {copied ? <CheckIcon /> : <CopyIcon />}
            </button>
        </div>
        {copied && <p className="text-sm text-green-600 mt-3 animate-pulse">¡Enlace copiado!</p>}
    </div>
  );
};

export default ShareButtons;