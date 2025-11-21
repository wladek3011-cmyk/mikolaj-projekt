import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Lock, Loader2 } from 'lucide-react';
import { authService } from '@/services/authService';
import { toast } from '@/components/ui/use-toast';

const LoginModal = ({ isOpen, onClose, onLoginSuccess }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Simulate network delay for realism
    setTimeout(() => {
      const success = authService.login(username, password);
      setIsLoading(false);
      
      if (success) {
        toast({
          title: "Zalogowano pomyślnie",
          description: "Witaj w panelu administratora!",
          className: "bg-green-600 text-white border-none"
        });
        onLoginSuccess();
        onClose();
        setUsername('');
        setPassword('');
      } else {
        setError('Nieprawidłowy login lub hasło');
        toast({
          variant: "destructive",
          title: "Błąd logowania",
          description: "Sprawdź dane i spróbuj ponownie."
        });
      }
    }, 800);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[80]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-white rounded-xl shadow-2xl z-[90] p-6 border border-gray-100"
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-serif font-bold text-amber-900 flex items-center gap-2">
                <Lock className="w-6 h-6" /> Panel Admina
              </h2>
              <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Login</label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-amber-500 outline-none transition-all"
                  placeholder="Wpisz login..."
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Hasło</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-amber-500 outline-none transition-all"
                  placeholder="Wpisz hasło..."
                  required
                />
              </div>

              {error && (
                <p className="text-red-500 text-sm font-medium bg-red-50 p-2 rounded">{error}</p>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-amber-900 hover:bg-amber-800 text-white py-3 rounded-lg font-bold shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Zaloguj się'}
              </button>
            </form>
            
            <div className="mt-4 text-center text-xs text-gray-400">
              Domyślne dane: admin / admin
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default LoginModal;