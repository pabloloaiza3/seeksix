import React from 'react';
import { Link } from 'react-router-dom';

const TwitterIcon = () => (
    <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
);

const FacebookIcon = () => (
    <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M9 8h-3v4h3v12h5V12h3.642L18 8h-4V6.333c0-1.091.646-1.333 1.145-1.333h2.855V0H14.19C10.244 0 9 2.163 9 5.254z" />
    </svg>
);

const InstagramIcon = () => (
    <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.85s-.011 3.585-.069 4.85c-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.585-.012-4.85-.07c-3.252-.148-4.771-1.691-4.919-4.919-.058-1.265-.07-1.645-.07-4.85s.012-3.585.07-4.85c.149-3.225 1.664-4.771 4.919-4.919C8.415 2.175 8.796 2.163 12 2.163zm0 1.447c-3.119 0-3.483.011-4.706.067-2.612.12-3.832 1.32-3.951 3.951-.056 1.222-.067 1.587-.067 4.706s.011 3.483.067 4.706c.12 2.612 1.338 3.832 3.951 3.951 1.222.056 1.587.067 4.706.067s3.483-.011 4.706-.067c2.612-.12 3.832-1.32 3.951-3.951.056-1.222.067-1.587.067-4.706s-.011-3.483-.067-4.706c-.12-2.612-1.338-3.832-3.951-3.951-1.222-.056-1.587-.067-4.706-.067zM12 6.874c-2.841 0-5.126 2.285-5.126 5.126s2.285 5.126 5.126 5.126 5.126-2.285 5.126-5.126-2.285-5.126-5.126-5.126zm0 8.813c-2.033 0-3.687-1.654-3.687-3.687s1.654-3.687 3.687-3.687 3.687 1.654 3.687 3.687-1.654 3.687-3.687 3.687zm4.883-9.45c-.783 0-1.419.636-1.419 1.419s.636 1.419 1.419 1.419 1.419-.636 1.419-1.419-.636-1.419-1.419-1.419z" />
    </svg>
);

const Footer: React.FC = () => {
    return (
        <footer className="bg-white text-brand-dark mt-16 border-t border-gray-200">
            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Brand Section */}
                    <div className="md:col-span-1">
                        <Link to="/" className="text-3xl font-bold">
                            Seek<span className="text-brand-accent">Six</span>
                        </Link>
                        <p className="mt-4 text-gray-500">Conversaciones que conectan.</p>
                        <div className="flex space-x-4 mt-6">
                            <a href="#" className="text-gray-500 hover:text-brand-primary transition-colors"><TwitterIcon /></a>
                            <a href="#" className="text-gray-500 hover:text-brand-primary transition-colors"><FacebookIcon /></a>
                            <a href="#" className="text-gray-500 hover:text-brand-primary transition-colors"><InstagramIcon /></a>
                        </div>
                    </div>

                    {/* Links Sections */}
                    <div>
                        <h3 className="text-lg font-semibold tracking-wider uppercase text-brand-dark">Empresa</h3>
                        <ul className="mt-4 space-y-2">
                            <li><Link to="/about" className="text-gray-500 hover:text-brand-primary transition-colors">Quiénes Somos</Link></li>
                            <li><Link to="/blog" className="text-gray-500 hover:text-brand-primary transition-colors">Blog</Link></li>
                            <li><Link to="/about#carreras" className="text-gray-500 hover:text-brand-primary transition-colors">Carreras</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold tracking-wider uppercase text-brand-dark">Soporte</h3>
                        <ul className="mt-4 space-y-2">
                            <li><Link to="/help#contact" className="text-gray-500 hover:text-brand-primary transition-colors">Contacto</Link></li>
                            <li><Link to="/help" className="text-gray-500 hover:text-brand-primary transition-colors">FAQ</Link></li>
                            <li><Link to="/help" className="text-gray-500 hover:text-brand-primary transition-colors">Centro de Ayuda</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold tracking-wider uppercase text-brand-dark">Legal</h3>
                        <ul className="mt-4 space-y-2">
                            <li><Link to="/legal" className="text-gray-500 hover:text-brand-primary transition-colors">Términos de Servicio</Link></li>
                            <li><Link to="/legal" className="text-gray-500 hover:text-brand-primary transition-colors">Política de Privacidad</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 border-t border-gray-200 pt-8 text-center text-gray-500">
                    <p>&copy; {new Date().getFullYear()} SeekSix. Todos los derechos reservados.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;