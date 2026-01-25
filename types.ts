
export interface ClothingItem {
  id: string;
  brand: string;
  category: string;
  condition: 'Excellent' | 'Very Good' | 'Good' | 'Fair';
  daily_rental_price_ils: number;
  bundle_suggestion: string;
  image_url: string;
  owner_name: string;
}

export interface AIAnalysisResult {
  brand: string;
  category: string;
  condition: 'Excellent' | 'Very Good' | 'Good' | 'Fair';
  daily_rental_price_ils: number;
  bundle_suggestion: string;
}
