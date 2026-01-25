
import React from 'react';
import { ClothingItem } from '../types';

interface ItemCardProps {
  item: ClothingItem;
}

const ItemCard: React.FC<ItemCardProps> = ({ item }) => {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow group">
      <div className="relative aspect-[3/4] overflow-hidden">
        <img 
          src={item.image_url} 
          alt={item.category} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-bold text-indigo-700">
          {item.condition}
        </div>
      </div>
      <div className="p-4">
        <div className="flex justify-between items-start mb-1">
          <h3 className="font-bold text-lg text-gray-800">{item.category}</h3>
          <span className="text-indigo-600 font-bold text-xl">₪{item.daily_rental_price_ils}</span>
        </div>
        <p className="text-sm text-gray-500 mb-2">{item.brand} • {item.owner_name}</p>
        <p className="text-xs text-gray-400 italic">"{item.bundle_suggestion}"</p>
        <button className="w-full mt-4 border-2 border-indigo-600 text-indigo-600 py-2 rounded-lg font-bold hover:bg-indigo-600 hover:text-white transition">
          השכירו עכשיו
        </button>
      </div>
    </div>
  );
};

export default ItemCard;
