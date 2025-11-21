
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Menu, Settings, Lock, LogOut } from 'lucide-react';
import { Toaster } from '@/components/ui/toaster.jsx';
import { toast } from '@/components/ui/use-toast.js';
import BookPage from '@/components/BookPage.jsx';
import BookTab from '@/components/BookTab.jsx';
import SnowEffect from '@/components/SnowEffect.jsx';
import AdminPanel from '@/components/AdminPanel.jsx';
import LoginModal from '@/components/LoginModal.jsx';
import ContactForm from '@/components/ContactForm.jsx';
import MusicPlayer from '@/components/MusicPlayer.jsx';
import { CATEGORIES } from '@/lib/constants.js';
import { contentService } from '@/services/contentService.js';
import { authService } from '@/services/authService.js';

// Animation Variants for 3D Page Flip
const leftPageVariants = {
  enter: (direction) => ({
    rotateY: direction > 0 ? 90 : 0,
    opacity: 1,
    zIndex: direction > 0 ? 20 : 10,
  }),
  center: {
    rotateY: 0,
    opacity: 1,
    zIndex: 15,
  },
  exit: (direction) => ({
    rotateY: direction > 0 ? 0 : 90,
    opacity: 1,
    zIndex: direction > 0 ? 10 : 20,
  })
};

const rightPageVariants = {
  enter: (direction) => ({
    rotateY: direction > 0 ? 0 : -90,
    opacity: 1,
    zIndex: direction > 0 ? 10 : 20,
  }),
  center: {
    rotateY: 0,
    opacity: 1,
    zIndex: 15,
  },
  exit: (direction) => ({
    rotateY: direction > 0 ? -90 : 0,
    opacity: 1,
    zIndex: direction > 0 ? 20 : 10,
  })
};

const transitionSettings = {
  duration: 0.6,
  ease: [0.645, 0.045, 0.355, 1.000] // cubic-bezier for smooth paper feel
};

function App() {
  const [currentPage, setCurrentPage] = useState('about');
  const [subPage, setSubPage] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [bookContent, setBookContent] = useState(null);

  // Initialize content and auth on mount
  useEffect(() => {
    document.title = "Wynajem Mikołajów - Profesjonalne wizyty Świętego Mikołaja";
    
    // Load content
    const initialContent = contentService.initialize();
    setBookContent(initialContent);

    // Check auth status
    setIsAuthenticated(authService.isAuthenticated());

    // Listen for content updates from Admin Panel
    const handleContentUpdate = () => {
      setBookContent(contentService.getAllContent());
    };
    window.addEventListener('content-updated', handleContentUpdate);
    return () => window.removeEventListener('content-updated', handleContentUpdate);
  }, []);

  const handlePageChange = (newPage) => {
    const currentIndex = CATEGORIES.findIndex(cat => cat.id === currentPage);
    const newIndex = CATEGORIES.findIndex(cat => cat.id === newPage);
    setDirection(newIndex > currentIndex ? 1 : -1);
    setCurrentPage(newPage);
    setSubPage(0);
  };

  const handleSubPageChange = (newSubPage) => {
    setDirection(newSubPage > subPage ? 1 : -1);
    setSubPage(newSubPage);
  };

  const handleLogout = () => {
    authService.logout();
    setIsAuthenticated(false);
    setIsAdminOpen(false);
    toast({
      title: "Wylogowano",
      description: "Do zobaczenia!",
    });
  };

  const leftTabs = CATEGORIES.filter(c => c.side === 'left');
  const rightTabs = CATEGORIES.filter(c => c.side === 'right');

  const getFooterContent = (hasPrev, hasNext, isLeftPage, pageNumber) => {
    const pageNumberElement = pageNumber && (
      <span className="text-xl md:text-2xl font-bold font-['Playfair Display'] text-amber-900/80 z-20">
        {pageNumber}
      </span>
    );

    if (isLeftPage) {
      return (
        <div className="flex justify-between items-end w-full px-5 md:px-10">
          <div className="flex items-center gap-4">
            {hasPrev && (
              <button 
                onClick={() => handleSubPageChange(subPage - 1)}
                className="flex items-center gap-1 text-lg md:text-xl font-bold font-['Playfair Display'] text-amber-900 hover:text-red-700 transition-colors px-6 py-3 bg-white/50 rounded-full shadow-md hover:bg-white/80"
              >
                <ArrowLeft className="w-6 h-6 md:w-7 md:h-7" /> Poprzednia
              </button>
            )}
            <button 
              onClick={() => setSubPage(0)}
              className="flex items-center gap-1 text-lg md:text-xl font-bold font-['Playfair Display'] text-amber-900 hover:text-red-700 transition-colors px-6 py-3 bg-white/50 rounded-full shadow-md hover:bg-white/80"
            >
              <Menu className="w-6 h-6 md:w-7 md:h-7" /> Menu
            </button>
          </div>
          {pageNumberElement}
        </div>
      );
    } else { // Right page
      return (
        <div className="flex justify-between items-end w-full px-5 md:px-10">
          {pageNumberElement}
          <div className="flex items-center gap-4">
            {hasNext && (
              <button 
                onClick={() => handleSubPageChange(subPage + 1)}
                className="flex items-center gap-1 text-lg md:text-xl font-bold font-['Playfair Display'] text-amber-900 hover:text-red-700 transition-colors px-6 py-3 bg-white/50 rounded-full shadow-md hover:bg-white/80"
              >
                Następna <ArrowRight className="w-6 h-6 md:w-7 md:h-7" />
              </button>
            )}
          </div>
        </div>
      );
    }
  };

  const getContent = () => {
    if (!bookContent) return { left: null, right: null };

    const currentCategoryData = CATEGORIES.find(c => c.id === currentPage);
    const totalSpreads = currentCategoryData ? currentCategoryData.totalSpreads : 1;

    // Fetch dynamic content from service/state
    const contentLeft = bookContent[currentPage]?.[`${subPage}-left`] || { type: 'empty' };
    const contentRight = bookContent[currentPage]?.[`${subPage}-right`] || { type: 'empty' };

    const hasNext = subPage < totalSpreads - 1;
    const hasPrev = subPage > 0;

    // Inject page numbers
    const pageNumberLeft = subPage * 2 + 1;
    const pageNumberRight = subPage * 2 + 2;

    // Inject combined footer content (navigation buttons and page number)
    contentLeft.footer = getFooterContent(hasPrev, false, true, pageNumberLeft);
    contentRight.footer = getFooterContent(false, hasNext, false, pageNumberRight);
    
    // Clear the individual pageNumber properties as they are now handled within footer
    delete contentLeft.pageNumber;
    delete contentRight.pageNumber;

    return { left: contentLeft, right: contentRight };
  };

  const currentContent = getContent();

  return (
    <div className="min-h-screen relative overflow-x-hidden flex flex-col">
      <SnowEffect />
      
      {/* Admin Toggle Button (Only visible when authenticated) */}
      <AnimatePresence>
        {isAuthenticated && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={() => setIsAdminOpen(true)}
            className="fixed bottom-10 right-10 z-50 bg-amber-900/90 backdrop-blur-sm p-5 rounded-full shadow-2xl hover:bg-amber-800 transition-all duration-300 text-white"
            whileHover={{ scale: 1.1 }}
          >
            <Settings className="w-8 h-8" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Login / Logout Button (Bottom Left) */}
      <motion.button
        onClick={() => isAuthenticated ? handleLogout() : setIsLoginOpen(true)}
        className={`fixed bottom-10 left-10 z-50 backdrop-blur-sm p-5 rounded-full shadow-2xl transition-all duration-300 text-white font-['Playfair Display'] ${
          isAuthenticated ? 'bg-red-700/90 hover:bg-red-800' : 'bg-gray-800/50 hover:bg-gray-800/80'
        }`}
        whileHover={{ scale: 1.1 }}
        title={isAuthenticated ? "Wyloguj się" : "Zaloguj się"}
      >
        {isAuthenticated ? <LogOut className="w-7 h-7" /> : <Lock className="w-7 h-7" />}
      </motion.button>

      {/* Music Player */}
      <MusicPlayer />

      {/* Admin Panel Overlay */}
      <AdminPanel 
        isOpen={isAdminOpen} 
        onClose={() => setIsAdminOpen(false)} 
        currentCategory={currentPage}
        currentSpread={subPage}
      />

      {/* Login Modal */}
      <LoginModal 
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        onLoginSuccess={() => setIsAuthenticated(true)}
      />

      {/* Section 1: Book */}
      <section className="w-full min-h-screen flex flex-col items-center justify-center relative bg-top-section py-12 md:py-20">
        <div className="container mx-auto px-4 flex flex-col items-center justify-center">
          <div className="relative w-full max-w-screen-xl mt-12 md:mt-20 mb-20">
            <div className="relative perspective-[2000px]">
              
              {/* Left Tabs */}
              <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-[90%] hidden lg:flex flex-col gap-5 z-10">
                {leftTabs.map((category, index) => (
                  <BookTab
                    key={category.id}
                    label={category.label}
                    image={category.image}
                    isActive={currentPage === category.id}
                    onClick={() => handlePageChange(category.id)}
                    side="left"
                    index={index}
                  />
                ))}
              </div>

              {/* Right Tabs */}
              <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-[90%] hidden lg:flex flex-col gap-5 z-10">
                {rightTabs.map((category, index) => (
                  <BookTab
                    key={category.id}
                    label={category.label}
                    image={category.image}
                    isActive={currentPage === category.id}
                    onClick={() => handlePageChange(category.id)}
                    side="right"
                    index={index}
                  />
                ))}
              </div>

              {/* Mobile Navigation */}
              <div className="lg:hidden mb-8 flex flex-wrap gap-3 justify-center">
                {CATEGORIES.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => handlePageChange(category.id)}
                    className={`px-5 py-2.5 text-lg rounded-lg text-white font-semibold font-['Playfair Display'] transition-all duration-300 ${
                      currentPage === category.id
                        ? 'bg-red-700 scale-105 shadow-lg'
                        : 'bg-white/20 hover:bg-white/30'
                    }`}
                  >
                    {category.label}
                  </button>
                ))}
              </div>

              {/* The Book */}
              <div className="relative z-20 w-full aspect-[1.4] shadow-2xl rounded-xl overflow-hidden md:overflow-visible">
                 <img 
                   src="https://i.postimg.cc/wvfGRLH8/book.png" 
                   alt="Otwarta Księga Mikołaja" 
                   className="absolute inset-0 w-full h-full object-fill"
                 />
                 
                 <div className="absolute inset-0 grid grid-cols-2 px-[5%] py-[3%] gap-[2%]">
                    {/* Left Page */}
                    <div className="relative h-full">
                       <AnimatePresence mode="popLayout" custom={direction} initial={false}>
                        <motion.div
                          key={`${currentPage}-${subPage}-left`}
                          custom={direction}
                          variants={leftPageVariants}
                          initial="enter"
                          animate="center"
                          exit="exit"
                          transition={transitionSettings}
                          style={{ transformOrigin: "right center", transformStyle: "preserve-3d" }}
                          className="absolute inset-0 p-4 md:p-8 bg-[url('https://i.postimg.cc/QtxzMS2v/strona_książki.png')] bg-cover bg-center flex flex-col justify-between"
                        >
                          <BookPage content={currentContent.left} />
                        </motion.div>
                      </AnimatePresence>
                    </div>

                    {/* Right Page */}
                    <div className="relative h-full">
                       <AnimatePresence mode="popLayout" custom={direction} initial={false}>
                        <motion.div
                          key={`${currentPage}-${subPage}-right`}
                          custom={direction}
                          variants={rightPageVariants}
                          initial="enter"
                          animate="center"
                          exit="exit"
                          transition={transitionSettings}
                          style={{ transformOrigin: "left center", transformStyle: "preserve-3d" }}
                          className="absolute inset-0 p-4 md:p-8 bg-[url('https://i.postimg.cc/QtxzMS2v/strona_książki.png')] bg-cover bg-center flex flex-col justify-between"
                        >
                          <BookPage content={currentContent.right} />
                        </motion.div>
                      </AnimatePresence>
                    </div>
                 </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Contact Form */}
      {/* Zmniejszono padding, aby formularz kontaktowy był widoczny po jednym scrollu */}
      <section className="w-full min-h-screen flex flex-col items-center justify-center relative bg-bottom-section py-6 md:py-10">
        <div className="container mx-auto px-4">
          <ContactForm />
        </div>
      </section>

      <Toaster />
    </div>
  );
}

export default App;
