import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Save, Layout, Type, Image as ImageIcon, Film, Trash2, Plus, Bold, Move, Maximize, ZoomIn } from 'lucide-react';
import { CATEGORIES, PAGE_TYPES } from '@/lib/constants.js';
import { contentService } from '@/services/contentService.js';
import { toast } from '@/components/ui/use-toast.js';

const AdminPanel = ({ isOpen, onClose, currentCategory, currentSpread }) => {
  const [selectedCategory, setSelectedCategory] = useState(currentCategory || CATEGORIES[0].id);
  const [selectedSpread, setSelectedSpread] = useState(currentSpread || 0);
  const [selectedSide, setSelectedSide] = useState('left');
  
  const [formData, setFormData] = useState({
    type: 'empty',
    title: '',
    items: [],
    images: [],
    videoUrl: '',
    image: '',
    richText: '',
    imagePosition: { x: 50, y: 50 },
    imageScale: 1
  });

  // Load data when selection changes
  useEffect(() => {
    const data = contentService.getPageContent(selectedCategory, selectedSpread, selectedSide);
    if (data) {
      setFormData({
        type: data.type || 'empty',
        title: data.title || '',
        items: data.items || [],
        images: data.images || [],
        videoUrl: data.videoUrl || '',
        image: data.image || '',
        richText: data.richText || '',
        imagePosition: data.imagePosition || { x: 50, y: 50 },
        imageScale: data.imageScale || 1
      });
    }
  }, [selectedCategory, selectedSpread, selectedSide, isOpen]);

  // Sync with props if panel opens
  useEffect(() => {
    if (isOpen) {
      setSelectedCategory(currentCategory);
      setSelectedSpread(currentSpread);
    }
  }, [isOpen, currentCategory, currentSpread]);

  const handleSave = () => {
    contentService.savePageContent(selectedCategory, selectedSpread, selectedSide, formData);
    toast({
      title: "Zapisano zmiany",
      description: "Treść strony została zaktualizowana.",
      className: "bg-green-600 text-white border-none"
    });
  };

  const handleAddItem = () => {
    setFormData(prev => ({ ...prev, items: [...prev.items, ''] }));
  };

  const handleItemChange = (index, value) => {
    const newItems = [...formData.items];
    newItems[index] = value;
    setFormData(prev => ({ ...prev, items: newItems }));
  };

  const handleRemoveItem = (index) => {
    const newItems = formData.items.filter((_, i) => i !== index);
    setFormData(prev => ({ ...prev, items: newItems }));
  };

  const handleAddImage = () => {
    setFormData(prev => ({ ...prev, images: [...prev.images, ''] }));
  };

  const handleImageChange = (index, value) => {
    const newImages = [...formData.images];
    newImages[index] = value;
    setFormData(prev => ({ ...prev, images: newImages }));
  };

  const handleRemoveImage = (index) => {
    const newImages = formData.images.filter((_, i) => i !== index);
    setFormData(prev => ({ ...prev, images: newImages }));
  };

  const handleFormatText = (format, value) => {
    const textarea = document.getElementById('rich-textarea');
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const currentText = formData.richText || '';
    const selectedText = currentText.substring(start, end);
    
    let newText = currentText;

    if (selectedText.length > 0) {
      // Apply to selection
      let formattedFragment = '';
      switch (format) {
        case 'bold':
          formattedFragment = `<b>${selectedText}</b>`;
          break;
        case 'color':
          formattedFragment = `<span style="color: ${value}">${selectedText}</span>`;
          break;
        case 'size':
          formattedFragment = `<span style="font-size: ${value}">${selectedText}</span>`;
          break;
        default:
          return;
      }
      newText = currentText.substring(0, start) + formattedFragment + currentText.substring(end);
    } else {
      toast({
        title: "Zaznacz tekst",
        description: "Najpierw zaznacz fragment tekstu, który chcesz sformatować.",
        variant: "destructive"
      });
      return;
    }

    setFormData(prev => ({ ...prev, richText: newText }));
  };

  const currentCategoryData = CATEGORIES.find(c => c.id === selectedCategory);
  const maxSpreads = currentCategoryData ? currentCategoryData.totalSpreads : 1;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full md:w-[500px] bg-white shadow-2xl z-[70] overflow-y-auto border-l border-gray-200"
          >
            <div className="p-6 space-y-6">
              <div className="flex justify-between items-center border-b pb-4">
                <h2 className="text-2xl font-['Playfair Display'] font-bold text-amber-900">Edytor Treści</h2>
                <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                  <X className="w-6 h-6 text-gray-500" />
                </button>
              </div>

              {/* Navigation Controls */}
              <div className="space-y-4 bg-gray-50 p-4 rounded-lg">
                <div>
                  <label className="block text-sm font-medium font-['Playfair Display'] text-gray-700 mb-1">Kategoria</label>
                  <select 
                    value={selectedCategory}
                    onChange={(e) => {
                      setSelectedCategory(e.target.value);
                      setSelectedSpread(0);
                    }}
                    className="w-full p-2 border rounded-md bg-white font-['Playfair Display']"
                  >
                    {CATEGORIES.map(cat => (
                      <option key={cat.id} value={cat.id}>{cat.label}</option>
                    ))}
                  </select>
                </div>

                <div className="flex gap-4">
                  <div className="flex-1">
                    <label className="block text-sm font-medium font-['Playfair Display'] text-gray-700 mb-1">Strona (Rozkładówka)</label>
                    <select 
                      value={selectedSpread}
                      onChange={(e) => setSelectedSpread(parseInt(e.target.value))}
                      className="w-full p-2 border rounded-md bg-white font-['Playfair Display']"
                    >
                      {Array.from({ length: maxSpreads }).map((_, i) => (
                        <option key={i} value={i}>Strona {i + 1}</option>
                      ))}
                    </select>
                  </div>
                  <div className="flex-1">
                    <label className="block text-sm font-medium font-['Playfair Display'] text-gray-700 mb-1">Strona L/P</label>
                    <div className="flex rounded-md shadow-sm" role="group">
                      <button
                        type="button"
                        onClick={() => setSelectedSide('left')}
                        className={`px-4 py-2 text-sm font-medium font-['Playfair Display'] border rounded-l-lg flex-1 ${
                          selectedSide === 'left' ? 'bg-amber-900 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        Lewa
                      </button>
                      <button
                        type="button"
                        onClick={() => setSelectedSide('right')}
                        className={`px-4 py-2 text-sm font-medium font-['Playfair Display'] border rounded-r-lg flex-1 ${
                          selectedSide === 'right' ? 'bg-amber-900 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        Prawa
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content Type Selector */}
              <div>
                <label className="block text-sm font-medium font-['Playfair Display'] text-gray-700 mb-2">Typ Zawartości</label>
                <div className="grid grid-cols-3 gap-2">
                  {PAGE_TYPES.map(type => (
                    <button
                      key={type.value}
                      onClick={() => setFormData(prev => ({ ...prev, type: type.value }))}
                      className={`p-2 text-xs md:text-sm border rounded-md transition-all font-['Playfair Display'] ${
                        formData.type === type.value 
                          ? 'bg-red-50 border-red-500 text-red-700 font-bold ring-1 ring-red-500' 
                          : 'bg-white hover:bg-gray-50 text-gray-600'
                      }`}
                    >
                      {type.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Dynamic Form Fields */}
              <div className="space-y-4 border-t pt-4">
                
                {/* Title Field (Common) */}
                {(formData.type === 'text' || formData.type === 'gallery' || formData.type === 'video') && (
                  <div>
                    <label className="block text-sm font-medium font-['Playfair Display'] text-gray-700 mb-1">Tytuł Nagłówka</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={formData.title}
                        onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                        className="flex-1 p-2 border rounded-md focus:ring-2 focus:ring-amber-500 outline-none text-lg font-['Playfair Display']"
                        placeholder="Wpisz tytuł..."
                      />
                    </div>
                  </div>
                )}

                {/* Rich Text Editor */}
                {formData.type === 'text' && (
                  <div className="mt-4">
                    <label className="block text-sm font-medium font-['Playfair Display'] text-gray-700 mb-1">Edytor Tekstu (Opis)</label>
                    
                    {/* Toolbar */}
                    <div className="flex flex-wrap items-center gap-2 mb-2 p-2 bg-gray-50 rounded-t-md border border-gray-200">
                      {/* Bold */}
                      <button 
                        type="button"
                        onClick={() => handleFormatText('bold')} 
                        className="p-2 hover:bg-gray-200 rounded font-bold border bg-white text-gray-700 font-['Playfair Display']"
                        title="Pogrubienie"
                      >
                        <Bold className="w-4 h-4" />
                      </button>

                      <div className="w-px h-6 bg-gray-300 mx-1"></div>

                      {/* Sizes */}
                      <div className="flex gap-1">
                        <button type="button" onClick={() => handleFormatText('size', '0.875rem')} className="px-2 py-1 text-xs border rounded bg-white hover:bg-gray-50 text-gray-700 font-['Playfair Display']" title="Mała czcionka">A-</button>
                        <button type="button" onClick={() => handleFormatText('size', '1rem')} className="px-2 py-1 text-sm border rounded bg-white hover:bg-gray-50 text-gray-700 font-['Playfair Display']" title="Normalna czcionka">A</button>
                        <button type="button" onClick={() => handleFormatText('size', '1.25rem')} className="px-2 py-1 text-lg border rounded bg-white hover:bg-gray-50 text-gray-700 font-['Playfair Display']" title="Duża czcionka">A+</button>
                      </div>

                      <div className="w-px h-6 bg-gray-300 mx-1"></div>

                      {/* Colors */}
                      <div className="flex gap-1 items-center">
                        <button type="button" onClick={() => handleFormatText('color', '#b91c1c')} className="w-6 h-6 rounded-full bg-red-700 border border-gray-200 shadow-sm hover:scale-110 transition-transform" title="Czerwony"></button>
                        <button type="button" onClick={() => handleFormatText('color', '#78350f')} className="w-6 h-6 rounded-full bg-amber-900 border border-gray-200 shadow-sm hover:scale-110 transition-transform" title="Brązowy"></button>
                        <button type="button" onClick={() => handleFormatText('color', '#000000')} className="w-6 h-6 rounded-full bg-black border border-gray-200 shadow-sm hover:scale-110 transition-transform" title="Czarny"></button>
                      </div>
                    </div>

                    <textarea
                      id="rich-textarea"
                      value={formData.richText || ''}
                      onChange={(e) => setFormData(prev => ({ ...prev, richText: e.target.value }))}
                      className="w-full p-3 border rounded-b-md min-h-[150px] font-['Playfair Display'] text-sm focus:ring-2 focus:ring-amber-500 outline-none"
                      placeholder="Wpisz tekst tutaj... Zaznacz fragment i użyj paska narzędzi, aby sformatować."
                    />
                    <p className="text-xs text-gray-500 mt-1 font-['Playfair Display']">Obsługuje HTML. Użyj paska narzędzi do formatowania.</p>

                    {/* Live Preview */}
                    <div className="mt-4">
                      <label className="block text-sm font-medium font-['Playfair Display'] text-gray-700 mb-1">Podgląd na żywo:</label>
                      <div 
                        className="p-4 border rounded-md bg-white min-h-[100px] prose prose-sm max-w-none font-['Playfair Display']"
                      >
                        <div dangerouslySetInnerHTML={{ __html: formData.richText || '<span class="text-gray-400 italic">Podgląd tekstu...</span>' }} />
                      </div>
                    </div>
                  </div>
                )}

                {/* Text Items (Existing) */}
                {formData.type === 'text' && (
                  <div className="mt-4 pt-4 border-t border-dashed">
                    <label className="block text-sm font-medium font-['Playfair Display'] text-gray-700 mb-1">Lista Elementów (Punktory)</label>
                    <div className="space-y-2">
                      {formData.items.map((item, idx) => (
                        <div key={idx} className="flex gap-2">
                          <input
                            type="text"
                            value={item}
                            onChange={(e) => handleItemChange(idx, e.target.value)}
                            className="flex-1 p-2 border rounded-md text-sm font-['Playfair Display']"
                            placeholder="Treść punktu..."
                          />
                          <button onClick={() => handleRemoveItem(idx)} className="p-2 text-red-500 hover:bg-red-50 rounded">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                      <button 
                        onClick={handleAddItem}
                        className="flex items-center gap-1 text-sm text-amber-700 font-medium hover:text-amber-900 font-['Playfair Display']"
                      >
                        <Plus className="w-4 h-4" /> Dodaj punkt
                      </button>
                    </div>
                  </div>
                )}

                {/* Single Image */}
                {formData.type === 'image' && (
                  <div>
                    <label className="block text-sm font-medium font-['Playfair Display'] text-gray-700 mb-1">URL Obrazka</label>
                    <div className="flex gap-2">
                      <ImageIcon className="w-5 h-5 text-gray-400 mt-2" />
                      <input
                        type="text"
                        value={formData.image}
                        onChange={(e) => setFormData(prev => ({ ...prev, image: e.target.value }))}
                        className="flex-1 p-2 border rounded-md font-['Playfair Display']"
                        placeholder="https://..."
                      />
                    </div>
                    
                    {/* Image Adjustments */}
                    {formData.image && (
                      <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200 space-y-4">
                        <h3 className="text-sm font-bold text-amber-900 font-['Playfair Display'] flex items-center gap-2">
                          <Move className="w-4 h-4" /> Dopasowanie zdjęcia
                        </h3>
                        
                        {/* Position X */}
                        <div>
                          <div className="flex justify-between text-xs text-gray-600 mb-1">
                            <span>Poziomo (X)</span>
                            <span>{formData.imagePosition?.x || 50}%</span>
                          </div>
                          <input 
                            type="range" 
                            min="0" 
                            max="100" 
                            value={formData.imagePosition?.x || 50}
                            onChange={(e) => setFormData(prev => ({ 
                              ...prev, 
                              imagePosition: { ...prev.imagePosition, x: parseInt(e.target.value) } 
                            }))}
                            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-amber-900"
                          />
                        </div>

                        {/* Position Y */}
                        <div>
                          <div className="flex justify-between text-xs text-gray-600 mb-1">
                            <span>Pionowo (Y)</span>
                            <span>{formData.imagePosition?.y || 50}%</span>
                          </div>
                          <input 
                            type="range" 
                            min="0" 
                            max="100" 
                            value={formData.imagePosition?.y || 50}
                            onChange={(e) => setFormData(prev => ({ 
                              ...prev, 
                              imagePosition: { ...prev.imagePosition, y: parseInt(e.target.value) } 
                            }))}
                            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-amber-900"
                          />
                        </div>

                        {/* Scale */}
                        <div>
                          <div className="flex justify-between text-xs text-gray-600 mb-1">
                            <span className="flex items-center gap-1"><ZoomIn className="w-3 h-3" /> Skala (Zoom)</span>
                            <span>{formData.imageScale || 1}x</span>
                          </div>
                          <input 
                            type="range" 
                            min="1" 
                            max="3" 
                            step="0.1"
                            value={formData.imageScale || 1}
                            onChange={(e) => setFormData(prev => ({ 
                              ...prev, 
                              imageScale: parseFloat(e.target.value)
                            }))}
                            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-amber-900"
                          />
                        </div>
                      </div>
                    )}

                    {/* Preview */}
                    {formData.image && (
                      <div className="mt-4">
                        <label className="block text-sm font-medium font-['Playfair Display'] text-gray-700 mb-1">Podgląd:</label>
                        <div className="h-64 w-full bg-gray-100 rounded-md overflow-hidden relative border border-gray-200 shadow-inner">
                          <img 
                            src={formData.image} 
                            alt="Preview" 
                            className="w-full h-full object-cover transition-all duration-100" 
                            style={{
                              objectPosition: `${formData.imagePosition?.x || 50}% ${formData.imagePosition?.y || 50}%`,
                              transform: `scale(${formData.imageScale || 1})`
                            }}
                          />
                        </div>
                        <p className="text-xs text-gray-500 mt-1 text-center">Tak zdjęcie będzie wyglądać w ramce.</p>
                      </div>
                    )}
                  </div>
                )}

                {/* Gallery Images */}
                {formData.type === 'gallery' && (
                  <div>
                    <label className="block text-sm font-medium font-['Playfair Display'] text-gray-700 mb-1">Zdjęcia w Galerii</label>
                    <div className="space-y-2">
                      {formData.images.map((img, idx) => (
                        <div key={idx} className="flex gap-2 items-start">
                          <div className="flex-1 space-y-1">
                            <input
                              type="text"
                              value={img}
                              onChange={(e) => handleImageChange(idx, e.target.value)}
                              className="w-full p-2 border rounded-md text-sm font-['Playfair Display']"
                              placeholder="URL zdjęcia..."
                            />
                            {img && <img src={img} alt="" className="h-16 object-cover rounded border" />}
                          </div>
                          <button onClick={() => handleRemoveImage(idx)} className="p-2 text-red-500 hover:bg-red-50 rounded mt-1">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                      <button 
                        onClick={handleAddImage}
                        className="flex items-center gap-1 text-sm text-amber-700 font-medium hover:text-amber-900 font-['Playfair Display']"
                      >
                        <Plus className="w-4 h-4" /> Dodaj zdjęcie
                      </button>
                    </div>
                  </div>
                )}

                {/* Video URL */}
                {formData.type === 'video' && (
                  <div>
                    <label className="block text-sm font-medium font-['Playfair Display'] text-gray-700 mb-1">Link do Wideo (YouTube/MP4)</label>
                    <div className="flex gap-2">
                      <Film className="w-5 h-5 text-gray-400 mt-2" />
                      <input
                        type="text"
                        value={formData.videoUrl}
                        onChange={(e) => setFormData(prev => ({ ...prev, videoUrl: e.target.value }))}
                        className="flex-1 p-2 border rounded-md font-['Playfair Display']"
                        placeholder="https://youtube.com/..."
                      />
                    </div>
                    <p className="text-xs text-gray-500 mt-1 font-['Playfair Display']">Obsługuje linki YouTube oraz bezpośrednie pliki .mp4</p>
                  </div>
                )}

              </div>

              {/* Save Button */}
              <div className="pt-4 sticky bottom-0 bg-white pb-4 border-t">
                <button
                  onClick={handleSave}
                  className="w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-bold shadow-lg transition-all active:scale-95 font-['Playfair Display']"
                >
                  <Save className="w-5 h-5" /> Zapisz Zmiany
                </button>
              </div>

            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default AdminPanel;