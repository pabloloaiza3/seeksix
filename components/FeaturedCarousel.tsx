import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

const ChevronLeftIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
    </svg>
);

const ChevronRightIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
    </svg>
);


const FeaturedCarousel: React.FC = () => {
    const { events } = useAppContext();
    const [currentIndex, setCurrentIndex] = useState(0);
    const intervalRef = useRef<number | null>(null);

    // Select first 5 upcoming events to feature
    const featuredEvents = events.filter(event => new Date(event.date) > new Date()).slice(0, 5);

    const goToPrevious = useCallback(() => {
        const isFirstSlide = currentIndex === 0;
        const newIndex = isFirstSlide ? featuredEvents.length - 1 : currentIndex - 1;
        setCurrentIndex(newIndex);
    }, [currentIndex, featuredEvents.length]);

    const goToNext = useCallback(() => {
        const isLastSlide = currentIndex === featuredEvents.length - 1;
        const newIndex = isLastSlide ? 0 : currentIndex + 1;
        setCurrentIndex(newIndex);
    }, [currentIndex, featuredEvents.length]);
    
    const goToSlide = (slideIndex: number) => {
        setCurrentIndex(slideIndex);
    };

    const startAutoplay = useCallback(() => {
        if (intervalRef.current) clearInterval(intervalRef.current);
        intervalRef.current = window.setInterval(() => {
            goToNext();
        }, 5000);
    }, [goToNext]);

    const stopAutoplay = () => {
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
        }
    };
    
    useEffect(() => {
        startAutoplay();
        return () => stopAutoplay();
    }, [startAutoplay]);
    
    if (featuredEvents.length === 0) {
        return null; // Don't render if no events to feature
    }

    return (
        <div 
            className="relative h-[28rem] w-full mx-auto mb-8 rounded-lg shadow-lifted overflow-hidden border border-gray-200"
            onMouseEnter={stopAutoplay}
            onMouseLeave={startAutoplay}
        >
            <div className="relative h-full">
                 <div className="w-full h-full flex transition-transform ease-in-out duration-700" style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
                    {featuredEvents.map((event) => (
                        <div key={event.id} className="w-full h-full flex-shrink-0 relative">
                             <img src={event.imageUrl} alt={event.title} className="w-full h-full object-cover" />
                             <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col items-center justify-center text-center text-white p-4">
                                <p className="text-sm font-bold uppercase tracking-widest bg-brand-accent px-3 py-1 rounded-full mb-4">{event.theme}</p>
                                <h2 className="text-4xl md:text-5xl font-extrabold mb-4 drop-shadow-lg">{event.title}</h2>
                                <p className="max-w-xl mb-6 text-lg drop-shadow-md">{new Date(event.date).toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                                <Link to={`/event/${event.id}`} className="bg-white hover:bg-gray-200 text-brand-dark font-bold py-3 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-105 shadow-lg">
                                    Ver Detalles
                                </Link>
                             </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Left Arrow */}
            <button onClick={goToPrevious} className="absolute top-1/2 left-4 -translate-y-1/2 bg-black/40 hover:bg-black/70 text-white rounded-full p-2 transition-colors z-10">
                <ChevronLeftIcon />
            </button>
            {/* Right Arrow */}
            <button onClick={goToNext} className="absolute top-1/2 right-4 -translate-y-1/2 bg-black/40 hover:bg-black/70 text-white rounded-full p-2 transition-colors z-10">
                <ChevronRightIcon />
            </button>

             {/* Dots */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2 z-10">
                {featuredEvents.map((_, slideIndex) => (
                    <button 
                        key={slideIndex} 
                        onClick={() => goToSlide(slideIndex)}
                        className={`w-3 h-3 rounded-full transition-all duration-300 ${currentIndex === slideIndex ? 'bg-white scale-125' : 'bg-white/50'}`}
                        aria-label={`Ir a la diapositiva ${slideIndex + 1}`}
                    />
                ))}
            </div>
        </div>
    );
};

export default FeaturedCarousel;