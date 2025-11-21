import { CATEGORIES } from '@/lib/constants';

const STORAGE_KEY = 'book_content_v1';

// Initial seed data to populate the book if storage is empty
const getInitialData = () => {
  const data = {};

  CATEGORIES.forEach(cat => {
    data[cat.id] = {};
    for (let i = 0; i < cat.totalSpreads; i++) {
      // Initialize Left Page
      data[cat.id][`${i}-left`] = {
        type: 'empty',
        title: '',
        items: [],
        images: [],
        videoUrl: '',
        image: '',
        imagePosition: { x: 50, y: 50 },
        imageScale: 1
      };
      // Initialize Right Page
      data[cat.id][`${i}-right`] = {
        type: 'empty',
        title: '',
        items: [],
        images: [],
        videoUrl: '',
        image: '',
        imagePosition: { x: 50, y: 50 },
        imageScale: 1
      };
    }
  });

  // Seed specific content from original requirements
  if (data['kindergartens']) {
    data['kindergartens']['0-left'] = {
      type: 'text',
      title: 'Przedszkola',
      items: ['Święty Mikołaj w przedszkolach i żłobkach', 'Wizyta trwająca do 1 godziny - 450zł'],
      images: [],
      videoUrl: '',
      image: '',
      imagePosition: { x: 50, y: 50 },
      imageScale: 1
    };
  }

  if (data['corporate']) {
    data['corporate']['0-left'] = {
      type: 'text',
      title: 'Eventy firmowe',
      items: [
        'Wizyta Mikołaja: 500zł/h',
        'Mikołaj anglojęzyczny: 550zł/h',
        'Śnieżynka: 350zł/h',
        'Wypożyczenie tronu/fotela Mikołaja: od 800zł/dzień'
      ],
      images: [],
      videoUrl: '',
      image: '',
      imagePosition: { x: 50, y: 50 },
      imageScale: 1
    };
  }

  return data;
};

export const contentService = {
  initialize: () => {
    const existing = localStorage.getItem(STORAGE_KEY);
    if (!existing) {
      const initial = getInitialData();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
      return initial;
    }
    return JSON.parse(existing);
  },

  getAllContent: () => {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : getInitialData();
  },

  getPageContent: (categoryId, spreadIndex, side) => {
    const allData = contentService.getAllContent();
    const categoryData = allData[categoryId];
    if (!categoryData) return null;
    return categoryData[`${spreadIndex}-${side}`] || { type: 'empty' };
  },

  savePageContent: (categoryId, spreadIndex, side, content) => {
    const allData = contentService.getAllContent();
    if (!allData[categoryId]) allData[categoryId] = {};
    
    allData[categoryId][`${spreadIndex}-${side}`] = content;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(allData));
    
    // Dispatch a custom event so the app can react to changes immediately
    window.dispatchEvent(new Event('content-updated'));
  }
};