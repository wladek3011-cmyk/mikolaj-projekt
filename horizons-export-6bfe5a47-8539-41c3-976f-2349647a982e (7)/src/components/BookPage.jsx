
import React from 'react';
import { Play } from 'lucide-react';

const BookPage = ({ content }) => {
  // Defensive check: if content is missing, render a placeholder
  if (!content) {
    return <div className="w-full h-full" />;
  }

  // Helper to determine video type
  const getVideoEmbed = (url) => {
    if (!url) return null;
    if (url.includes('youtube.com') || url.includes('youtu.be')) {
      const videoId = url.split('v=')[1] || url.split('/').pop();
      const embedUrl = `https://www.youtube.com/embed/${videoId}`;
      return (
        <iframe 
          src={embedUrl} 
          className="w-full h-full rounded-lg shadow-lg" 
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
          allowFullScreen
        />
      );
    }
    return (
      <video controls className="w-full h-full rounded-lg shadow-lg bg-black">
        <source src={url} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    );
  };

  return (
    <div className="w-full h-full flex flex-col relative pb-16"> {/* Increased padding-bottom to make space for footer */}
      
      <div className="flex-grow flex flex-col items-center justify-center w-full h-full relative min-h-0 px-5 py-5 md:px-10 md:py-8">
        
        {/* Gallery Mode */}
        {content.type === 'gallery' && (
          <div className="flex flex-col w-full h-full">
            {content.title && (
              <h3 className="text-2xl font-['Playfair Display'] text-red-800 mb-4 font-bold text-center shrink-0 z-10">{content.title}</h3>
            )}
            
            <div className="flex-grow flex flex-col justify-between w-full min-h-0 p-1">
              {Array.isArray(content.images) && content.images.length > 0 ? (
                <>
                  {/* Image 1: Top Right */}
                  <div className="w-[85%] h-[48%] self-end bg-white p-2 shadow-md transform rotate-1 hover:scale-105 hover:z-20 transition-all duration-500 ease-out flex items-center justify-center overflow-hidden border-2 border-white">
                     {content.images[0] ? (
                       <img 
                         src={content.images[0]} 
                         alt="Zdjęcie 1"
                         className="w-full h-full object-cover"
                       />
                     ) : (
                       <div className="w-full h-full bg-gray-100 flex items-center justify-center text-gray-400">Brak zdjęcia</div>
                     )}
                  </div>

                  {/* Image 2: Bottom Left */}
                  {content.images[1] && (
                    <div className="w-[85%] h-[48%] self-start bg-white p-2 shadow-md transform -rotate-1 hover:scale-105 hover:z-20 transition-all duration-500 ease-out flex items-center justify-center overflow-hidden border-2 border-white">
                       <img 
                         src={content.images[1]} 
                         alt="Zdjęcie 2"
                         className="w-full h-full object-cover"
                       />
                    </div>
                  )}
                </>
              ) : (
                 <div className="flex items-center justify-center h-full opacity-50">
                   <p className="font-['Playfair Display'] text-amber-900 text-lg">Brak zdjęć w galerii.</p>
                 </div>
              )}
            </div>
          </div>
        )}

        {/* Text Mode */}
        {content.type === 'text' && (
          <div className="w-full h-full flex flex-col items-center justify-center p-3 md:p-8 text-center">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-['Playfair Display'] text-red-800 mb-5 md:mb-10 font-bold border-b-2 border-red-100 pb-3 md:pb-5 w-full">
              {content.title || 'Tytuł'}
            </h2>
            <ul className="space-y-4 md:space-y-6 text-lg md:text-xl lg:text-2xl font-['Playfair Display'] text-amber-950 w-full text-left md:text-center">
              {Array.isArray(content.items) ? content.items.map((item, idx) => (
                <li key={idx} className="leading-relaxed flex items-start md:justify-center gap-3">
                  <span className="text-red-700 mt-2 md:hidden">•</span>
                  <span>{item}</span>
                </li>
              )) : (
                <li className="text-red-500 text-lg font-['Playfair Display']">Brak treści do wyświetlenia</li>
              )}
            </ul>
          </div>
        )}

        {/* Video Mode */}
        {content.type === 'video' && (
          <div className="w-full h-full flex flex-col items-center justify-center p-3">
            {content.title && (
              <h3 className="text-2xl font-['Playfair Display'] text-red-800 mb-5 font-bold">{content.title}</h3>
            )}
            <div className="w-full aspect-video bg-black/10 rounded-lg flex items-center justify-center">
              {content.videoUrl ? getVideoEmbed(content.videoUrl) : (
                <div className="text-center text-amber-900/50 text-lg font-['Playfair Display']">
                  <Play className="w-14 h-14 mx-auto mb-3 opacity-50" />
                  <p>Brak wideo</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Empty Page Mode */}
        {content.type === 'empty' && (
          <div className="w-full h-full flex items-center justify-center">
             {/* This area is intentionally left blank for empty pages */}
          </div>
        )}

        {/* Standard Image Mode */}
        {(content.type === 'image' || (!content.type && content.image)) && (
          <div className="w-full h-full flex items-center justify-center p-0"> 
            <img 
              src={content.image} 
              alt={content.alt || "Ilustracja"} 
              className="max-w-[120%] max-h-[120%] object-contain drop-shadow-lg border-2 border-white p-1" // Added border-2 border-white p-1
            />
          </div>
        )}

        {/* Fallback for unknown types */}
        {!content.type && !content.image && !content.footer && ( 
           <div className="text-center opacity-50">
             <p className="font-['Playfair Display'] text-amber-900 text-lg">Strona w przygotowaniu...</p>
           </div>
        )}
      </div>

      {/* Footer Navigation (now includes page number) */}
      <div className="absolute bottom-0 left-0 right-0 w-full z-20">
        {content.footer}
      </div>
    </div>
  );
};

export default BookPage;
