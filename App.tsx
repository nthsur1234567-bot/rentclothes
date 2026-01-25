
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import ItemCard from './components/ItemCard';
import LendModal from './components/LendModal';
import { ClothingItem, AIAnalysisResult } from './types';

const MOCK_ITEMS: ClothingItem[] = [
  {
    id: '1',
    brand: 'Levi\'s',
    category: 'ג\'ינס רחב',
    condition: 'Excellent',
    daily_rental_price_ils: 25,
    bundle_suggestion: 'שילוב מושלם עם גופיית ריב לבנה למראה קז׳ואל',
    image_url: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80',
    owner_name: 'נועה'
  },
  {
    id: '2',
    brand: 'Zara',
    category: 'ווסט מחויט',
    condition: 'Very Good',
    daily_rental_price_ils: 30,
    bundle_suggestion: 'הולך נהדר עם מכנסיים מחויטים בצבע תואם',
    image_url: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80',
    owner_name: 'מאיה'
  },
  {
    id: '3',
    brand: 'Nike',
    category: 'סווטשירט אוברסייז',
    condition: 'Good',
    daily_rental_price_ils: 20,
    bundle_suggestion: 'לבשו עם טייץ קצר למראה ספורטיבי מושלם',
    image_url: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80',
    owner_name: 'שירה'
  }
];

const App: React.FC = () => {
  const [items, setItems] = useState<ClothingItem[]>(MOCK_ITEMS);
  const [isLendModalOpen, setIsLendModalOpen] = useState(false);

  const handleAddItem = (result: AIAnalysisResult, imageUrl: string) => {
    const newItem: ClothingItem = {
      id: Math.random().toString(36).substr(2, 9),
      ...result,
      image_url: imageUrl,
      owner_name: 'את/ה' // In a real app, this would be the logged in user
    };
    setItems([newItem, ...items]);
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Navbar />
      
      {/* Hero Section */}
      <header className="relative py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-indigo-50 to-white overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10 text-center md:text-right md:flex md:items-center md:justify-between">
          <div className="md:w-1/2 mb-10 md:mb-0">
            <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
              הארון שלך <span className="text-indigo-600">יכול להרוויח</span> בשבילך.
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-lg mx-auto md:mx-0">
              השכירו את הבגדים שאתם לא לובשים והרוויחו כסף. מצאו פריטים ייחודיים מארונות של אחרים במחירים מעולים.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <button 
                onClick={() => setIsLendModalOpen(true)}
                className="bg-indigo-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition transform hover:-translate-y-1"
              >
                להשכרת פריט (Lend)
              </button>
              <button className="bg-white text-indigo-600 border-2 border-indigo-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-indigo-50 transition transform hover:-translate-y-1">
                חיפוש פריטים להשכרה
              </button>
            </div>
          </div>
          <div className="md:w-2/5 relative">
             <div className="absolute -top-10 -right-10 w-64 h-64 bg-indigo-100 rounded-full blur-3xl opacity-50"></div>
             <img 
               src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80" 
               alt="Fashion" 
               className="rounded-2xl shadow-2xl relative z-10"
             />
          </div>
        </div>
      </header>

      {/* Main Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">פריטים חמים באזור שלך</h2>
            <p className="text-gray-500">גלו מה השכנות שלכן לובשות היום</p>
          </div>
          <div className="hidden sm:flex gap-2">
            <button className="px-4 py-2 bg-white border rounded-lg text-sm font-medium hover:bg-gray-50">פופולרי</button>
            <button className="px-4 py-2 bg-white border rounded-lg text-sm font-medium hover:bg-gray-50">חדש באתר</button>
            <button className="px-4 py-2 bg-white border rounded-lg text-sm font-medium hover:bg-gray-50">מחיר (נמוך לגבוה)</button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {items.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      </main>

      {/* Benefits Section */}
      <section className="bg-indigo-900 text-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12 text-center">
          <div className="space-y-4">
            <div className="w-16 h-16 bg-indigo-800 rounded-2xl flex items-center justify-center mx-auto text-2xl">
              <i className="fas fa-leaf text-green-400"></i>
            </div>
            <h3 className="text-xl font-bold">אופנה בת קיימא</h3>
            <p className="text-indigo-200">צמצמו את הצריכה המוגזמת של בגדים חדשים על ידי שיתוף מה שכבר קיים.</p>
          </div>
          <div className="space-y-4">
            <div className="w-16 h-16 bg-indigo-800 rounded-2xl flex items-center justify-center mx-auto text-2xl">
              <i className="fas fa-coins text-yellow-400"></i>
            </div>
            <h3 className="text-xl font-bold">הכנסה נוספת</h3>
            <p className="text-indigo-200">תנו לארון שלכם לעבוד בשבילכם ולהכניס לכם כסף בכל חודש.</p>
          </div>
          <div className="space-y-4">
            <div className="w-16 h-16 bg-indigo-800 rounded-2xl flex items-center justify-center mx-auto text-2xl">
              <i className="fas fa-magic text-purple-400"></i>
            </div>
            <h3 className="text-xl font-bold">ניתוח חכם מבוסס AI</h3>
            <p className="text-indigo-200">אנחנו נדאג לתמחור, לקטגוריה ולתיאור הפריט בשבילך תוך שניות.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t py-12 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-2xl font-bold text-indigo-600">ClosetShare</div>
          <div className="flex gap-8 text-gray-500 font-medium">
            <a href="#" className="hover:text-indigo-600 transition">תנאי שימוש</a>
            <a href="#" className="hover:text-indigo-600 transition">פרטיות</a>
            <a href="#" className="hover:text-indigo-600 transition">צור קשר</a>
          </div>
          <div className="text-gray-400 text-sm">
            © 2024 ClosetShare. כל הזכויות שמורות.
          </div>
        </div>
      </footer>

      {/* Lend Item Modal */}
      <LendModal 
        isOpen={isLendModalOpen} 
        onClose={() => setIsLendModalOpen(false)} 
        onItemAdded={handleAddItem}
      />
      
      {/* Floating Action Button for Mobile */}
      <button 
        onClick={() => setIsLendModalOpen(true)}
        className="md:hidden fixed bottom-6 right-6 w-16 h-16 bg-indigo-600 text-white rounded-full shadow-2xl flex items-center justify-center text-2xl z-40"
      >
        <i className="fas fa-plus"></i>
      </button>
    </div>
  );
};

export default App;
