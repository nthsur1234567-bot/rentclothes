
import React, { useState, useRef } from 'react';
import { analyzeClothingImage } from '../services/geminiService';
import { AIAnalysisResult } from '../types';

interface LendModalProps {
  isOpen: boolean;
  onClose: () => void;
  onItemAdded: (result: AIAnalysisResult, imageUrl: string) => void;
}

const LendModal: React.FC<LendModalProps> = ({ isOpen, onClose, onItemAdded }) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AIAnalysisResult | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
        setAnalysisResult(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!selectedImage) return;
    
    setIsAnalyzing(true);
    try {
      const base64Data = selectedImage.split(',')[1];
      const result = await analyzeClothingImage(base64Data);
      setAnalysisResult(result);
    } catch (error) {
      console.error("Analysis failed", error);
      alert("משהו השתבש בניתוח התמונה. נסי שוב.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleConfirm = () => {
    if (analysisResult && selectedImage) {
      onItemAdded(analysisResult, selectedImage);
      onClose();
      // Reset state
      setSelectedImage(null);
      setAnalysisResult(null);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white rounded-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="p-6 border-b sticky top-0 bg-white z-10 flex justify-between items-center">
          <h2 className="text-2xl font-bold">העלאת פריט חדש</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <i className="fas fa-times text-xl"></i>
          </button>
        </div>

        <div className="p-6 space-y-6">
          {!selectedImage ? (
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-gray-300 rounded-xl p-12 flex flex-col items-center justify-center cursor-pointer hover:border-indigo-400 hover:bg-indigo-50 transition"
            >
              <i className="fas fa-cloud-upload-alt text-4xl text-gray-400 mb-4"></i>
              <p className="text-lg font-medium text-gray-600">לחצו להעלאת תמונת הפריט</p>
              <p className="text-sm text-gray-400 mt-2">JPEG, PNG עד 10MB</p>
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileChange} 
                className="hidden" 
                accept="image/*"
              />
            </div>
          ) : (
            <div className="space-y-4">
              <div className="relative aspect-square w-full max-w-sm mx-auto rounded-xl overflow-hidden shadow-lg">
                <img src={selectedImage} className="w-full h-full object-cover" alt="Preview" />
                <button 
                  onClick={() => setSelectedImage(null)}
                  className="absolute top-2 right-2 bg-red-500 text-white w-8 h-8 rounded-full flex items-center justify-center shadow-lg"
                >
                  <i className="fas fa-trash-alt"></i>
                </button>
              </div>

              {!analysisResult && !isAnalyzing && (
                <button 
                  onClick={handleAnalyze}
                  className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold text-lg hover:bg-indigo-700 transition flex items-center justify-center gap-2"
                >
                  <i className="fas fa-wand-magic-sparkles"></i>
                  נתח פריט באמצעות AI
                </button>
              )}

              {isAnalyzing && (
                <div className="text-center py-6">
                  <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600 mx-auto mb-4"></div>
                  <p className="text-indigo-600 font-semibold animate-pulse">ה-AI שלנו מנתח את הפריט שלך...</p>
                </div>
              )}

              {analysisResult && (
                <div className="bg-gray-50 p-6 rounded-xl border border-indigo-100 space-y-4 animate-fadeIn">
                  <div className="flex items-center gap-2 text-indigo-700 font-bold mb-2">
                    <i className="fas fa-check-circle"></i>
                    <span>תוצאות הניתוח האוטומטי:</span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs text-gray-400 block mb-1">מותג</label>
                      <p className="font-semibold">{analysisResult.brand}</p>
                    </div>
                    <div>
                      <label className="text-xs text-gray-400 block mb-1">קטגוריה</label>
                      <p className="font-semibold">{analysisResult.category}</p>
                    </div>
                    <div>
                      <label className="text-xs text-gray-400 block mb-1">מצב הפריט</label>
                      <p className="font-semibold">{analysisResult.condition}</p>
                    </div>
                    <div>
                      <label className="text-xs text-gray-400 block mb-1">מחיר מומלץ ליום</label>
                      <p className="font-bold text-indigo-600 text-lg">₪{analysisResult.daily_rental_price_ils}</p>
                    </div>
                  </div>
                  
                  <div className="pt-2">
                    <label className="text-xs text-gray-400 block mb-1">המלצת סטיילינג</label>
                    <p className="text-sm italic text-gray-600">"{analysisResult.bundle_suggestion}"</p>
                  </div>

                  <div className="pt-4 flex gap-3">
                    <button 
                      onClick={handleConfirm}
                      className="flex-1 bg-green-600 text-white py-3 rounded-xl font-bold hover:bg-green-700 transition"
                    >
                      אישור ופרסום הפריט
                    </button>
                    <button 
                      onClick={() => setAnalysisResult(null)}
                      className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-xl font-bold hover:bg-gray-300 transition"
                    >
                      ניתוח מחדש
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LendModal;
