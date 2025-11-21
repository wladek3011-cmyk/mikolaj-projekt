
import React, { useState, useRef } from 'react';
import { Send, User, Mail, MessageSquare, Phone, Calendar, MapPin, Building, Users, FileText } from 'lucide-react';
import { toast } from '@/components/ui/use-toast.js';
import emailjs from '@emailjs/browser';

const ContactForm = () => {
  const form = useRef();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    nip: '',
    visitDate: '',
    address: '',
    city: '',
    childrenCount: '',
    adultsCount: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // KONFIGURACJA EMAILJS
    // Zarejestruj się na https://www.emailjs.com/
    // Utwórz serwis (np. Gmail), szablon i pobierz klucz publiczny
    // Wstaw poniżej swoje dane:
    const SERVICE_ID = 'service_66cochl';     // np. 'service_xyz'
    const TEMPLATE_ID = 'template_6hg7vr8';   // np. 'template_abc'
    const PUBLIC_KEY = '8KWw7qu-qALrjgrAj';     // np. 'user_123456'

    // Sprawdzenie czy klucze zostały uzupełnione (dla celów deweloperskich)
    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      setTimeout(() => {
        toast({
          title: "Błąd konfiguracji",
          description: "Klucze EmailJS nie zostały poprawnie uzupełnione w kodzie (src/components/ContactForm.jsx).",
          variant: "destructive",
        });
        setIsSubmitting(false);
      }, 1000);
      return;
    }

    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form.current, PUBLIC_KEY)
      .then((result) => {
        console.log(result.text);
        toast({
          title: "Wiadomość wysłana! 🎅",
          description: "Dziękujemy za kontakt. Mikołaj (lub jego pomocnicy) odezwą się wkrótce!",
          className: "bg-green-50 border-green-200 text-green-900",
        });
        
        setFormData({
          name: '', email: '', phone: '', company: '', nip: '',
          visitDate: '', address: '', city: '', childrenCount: '', adultsCount: '', message: ''
        });
      }, (error) => {
        console.error(error.text);
        toast({
          title: "Błąd wysyłania",
          description: "Wystąpił problem z wysłaniem wiadomości. Spróbuj ponownie lub zadzwoń do nas.",
          variant: "destructive",
        });
      })
      .finally(() => {
        setIsSubmitting(false);
      });
  };

  return (
    <div className="w-full max-w-5xl mx-auto mt-20 mb-20 px-4 relative z-20">
      <div className="bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl overflow-hidden border-4 border-amber-900/20">
        <div className="grid md:grid-cols-5">
          
          {/* Left Side - Decorative/Info */}
          <div className="md:col-span-2 bg-red-800 text-white p-8 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/snow.png')]"></div>
            
            <div className="relative z-10">
              <h3 className="text-3xl font-bold font-['Playfair Display'] mb-4">Zamów Mikołaja</h3>
              <p className="text-red-100 mb-8 font-['Playfair Display']">Wypełnij formularz szczegółami wizyty, a my przygotujemy dla Ciebie magiczną ofertę!</p>
            </div>

            <div className="relative z-10 space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-red-700 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-red-200 uppercase tracking-wider">Email</p>
                  <p className="font-medium break-all">wladek3011@gmail.com</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-red-700 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-red-200 uppercase tracking-wider">Telefon</p>
                  <p className="font-medium">601 999 758</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Form */}
          <div className="md:col-span-3 p-6 md:p-8 bg-white">
            <form ref={form} onSubmit={handleSubmit} className="space-y-5">
              
              {/* Section: Dane Kontaktowe */}
              <div className="space-y-4">
                <h4 className="text-lg font-bold text-red-800 border-b border-red-100 pb-2 mb-3 font-['Playfair Display']">Dane Kontaktowe</h4>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-amber-900 uppercase tracking-wide flex items-center gap-1">
                      Imię i Nazwisko <span className="text-red-600">*</span>
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-gray-50 border border-gray-200 focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none transition-all text-sm"
                        placeholder="Jan Kowalski"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-amber-900 uppercase tracking-wide flex items-center gap-1">
                      Telefon <span className="text-red-600">*</span>
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-gray-50 border border-gray-200 focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none transition-all text-sm"
                        placeholder="+48..."
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-amber-900 uppercase tracking-wide flex items-center gap-1">
                    Email <span className="text-red-600">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-gray-50 border border-gray-200 focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none transition-all text-sm"
                      placeholder="jan@example.com"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-amber-900 uppercase tracking-wide flex items-center gap-1">
                      Firma / Instytucja
                    </label>
                    <div className="relative">
                      <Building className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-gray-50 border border-gray-200 focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none transition-all text-sm"
                        placeholder="Nazwa firmy"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-amber-900 uppercase tracking-wide flex items-center gap-1">
                      NIP
                    </label>
                    <div className="relative">
                      <FileText className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
                      <input
                        type="text"
                        name="nip"
                        value={formData.nip}
                        onChange={handleChange}
                        className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-gray-50 border border-gray-200 focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none transition-all text-sm"
                        placeholder="Dla firm"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Section: Szczegóły Wizyty */}
              <div className="space-y-4">
                <h4 className="text-lg font-bold text-red-800 border-b border-red-100 pb-2 mb-3 font-['Playfair Display']">Szczegóły Wizyty</h4>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-amber-900 uppercase tracking-wide flex items-center gap-1">
                    Termin wizyty
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
                    <input
                      type="datetime-local"
                      name="visitDate"
                      value={formData.visitDate}
                      onChange={handleChange}
                      className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-gray-50 border border-gray-200 focus:border-red-500 focus:ring-2 focus:ring-200 outline-none transition-all text-sm"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-amber-900 uppercase tracking-wide flex items-center gap-1">
                      Miejscowość <span className="text-red-600">*</span>
                    </label>
                    <div className="relative">
                      <MapPin className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
                      <input
                        type="text"
                        name="city"
                        required
                        value={formData.city}
                        onChange={handleChange}
                        className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-gray-50 border border-gray-200 focus:border-red-500 focus:ring-2 focus:ring-200 outline-none transition-all text-sm"
                        placeholder="Miasto"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-amber-900 uppercase tracking-wide flex items-center gap-1">
                      Adres (Ulica, nr) <span className="text-red-600">*</span>
                    </label>
                    <div className="relative">
                      <MapPin className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
                      <input
                        type="text"
                        name="address"
                        required
                        value={formData.address}
                        onChange={handleChange}
                        className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-gray-50 border border-gray-200 focus:border-red-500 focus:ring-2 focus:ring-200 outline-none transition-all text-sm"
                        placeholder="Ulica i numer"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-amber-900 uppercase tracking-wide flex items-center gap-1">
                      Ilość dzieci
                    </label>
                    <div className="relative">
                      <Users className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
                      <input
                        type="number"
                        min="0"
                        name="childrenCount"
                        value={formData.childrenCount}
                        onChange={handleChange}
                        className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-gray-50 border border-gray-200 focus:border-red-500 focus:ring-2 focus:ring-200 outline-none transition-all text-sm"
                        placeholder="0"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-amber-900 uppercase tracking-wide flex items-center gap-1">
                      Ilość dorosłych
                    </label>
                    <div className="relative">
                      <Users className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
                      <input
                        type="number"
                        min="0"
                        name="adultsCount"
                        value={formData.adultsCount}
                        onChange={handleChange}
                        className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-gray-50 border border-gray-200 focus:border-red-500 focus:ring-2 focus:ring-200 outline-none transition-all text-sm"
                        placeholder="0"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Section: Uwagi */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-amber-900 uppercase tracking-wide flex items-center gap-1">
                  Uwagi
                </label>
                <div className="relative">
                  <MessageSquare className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="3"
                    className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-gray-50 border border-gray-200 focus:border-red-500 focus:ring-2 focus:ring-200 outline-none transition-all resize-none text-sm"
                    placeholder="Dodatkowe informacje..."
                  ></textarea>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-red-800 hover:bg-red-900 text-white font-bold py-3.5 px-8 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed mt-2"
              >
                {isSubmitting ? (
                  "Wysyłanie..."
                ) : (
                  <>
                    Wyślij Zapytanie <Send className="w-5 h-5" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;
