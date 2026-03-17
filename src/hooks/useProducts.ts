import { useState, useEffect } from 'react';
import Papa from 'papaparse';
import { Product } from '../types';

// ============================================================================
// ADMIN CONFIGURATION
// ============================================================================
// 1. Publish your Google Sheet to the web as a CSV.
// 2. Paste the URL here. 
// Example: 'https://docs.google.com/spreadsheets/d/e/2PACX-.../pub?output=csv'
export const GOOGLE_SHEETS_CSV_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQhgiTI8u1TTg8mjQaRe60VxlLg24Orwg44ho3Cz1y97jFQvJ6X4bx3vAhqL0mHHXJ1MZ_6g_vYUUs2/pub?output=csv'; 

// AppSheet Image Configuration (Optional)
// If you use AppSheet to upload images, fill these in to construct the image URL.
// You can find these in your AppSheet Editor URL: https://www.appsheet.com/template/AppDef?appName=...
const APPSHEET_APP_NAME = 'HainanYulinTrading-16271955'; 
const APPSHEET_TABLE_NAME = 'Products'; // The name of the sheet tab

// ============================================================================

const mockProducts: Product[] = [
  {
    id: '1',
    name: 'NSK HTFM40-19G5UR4',
    category: 'Bearings',
    brand: 'NSK',
    description: 'High-precision linear guide bearing block. Suitable for industrial automation and precision machinery.',
    details: [
      'Motion & Control technology',
      'High rigidity and load capacity',
      'Smooth operation with low friction',
      'Long service life under heavy loads'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1580901368919-7738efb0f87e?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: '2',
    name: 'FAG NJ2320-E-XL-MPAX-QP51-C4',
    category: 'Bearings',
    brand: 'FAG',
    description: 'Cylindrical roller bearing, single row, X-life. Made in Germany. High load capacity.',
    details: [
      'X-life premium quality',
      'Solid brass cage (MPAX)',
      'Optimized internal geometry',
      'C4 radial internal clearance'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1530124566582-a618bc2615dc?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: '3',
    name: 'FAG F-551471.07.NU-4024',
    category: 'Bearings',
    brand: 'FAG',
    description: 'Specialized cylindrical roller bearing. Made in China.',
    details: [
      'Custom engineering for specific applications',
      'High durability materials',
      'Precision manufacturing standards'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1611078813455-888e25010996?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: '4',
    name: 'FAG QJ304-XL-MPA',
    category: 'Bearings',
    brand: 'FAG',
    description: 'Four-point contact bearing, X-life. Made in Germany.',
    details: [
      'Supports axial loads in both directions',
      'Solid brass cage',
      'X-life performance improvements',
      'Compact design'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1565891741441-64926e441838?q=80&w=1200&auto=format&fit=crop'
  }
];

// Helper to format AppSheet image URLs if needed
const formatImageUrl = (rawUrl: string) => {
  if (!rawUrl) return 'https://via.placeholder.com/400x300?text=No+Image';
  
  // If it's already a full http URL, return it
  if (rawUrl.startsWith('http')) return rawUrl;
  
  // If it's an AppSheet relative path (e.g., "Products_Images/123.jpg")
  if (APPSHEET_APP_NAME && APPSHEET_TABLE_NAME) {
    return `https://www.appsheet.com/template/gettablefileurl?appName=${encodeURIComponent(APPSHEET_APP_NAME)}&tableName=${encodeURIComponent(APPSHEET_TABLE_NAME)}&fileName=${encodeURIComponent(rawUrl)}`;
  }
  
  return rawUrl;
};

export function useProducts() {
  const [products, setProducts] = useState<Product[]>(mockProducts);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (GOOGLE_SHEETS_CSV_URL) {
      setIsLoading(true);
      Papa.parse(GOOGLE_SHEETS_CSV_URL, {
        download: true,
        header: true,
        skipEmptyLines: true,
        complete: (results) => {
          try {
            const parsedProducts = results.data
              .filter((row: any) => row.id && row.name) // Basic validation
              .map((row: any) => ({
                id: row.id,
                name: row.name,
                category: row.category || 'Uncategorized',
                brand: row.brand || 'Unknown',
                description: row.description || '',
                // Split details by a pipe character '|' if provided in the sheet
                details: row.details ? row.details.split('|').map((d: string) => d.trim()) : [],
                imageUrl: formatImageUrl(row.imageUrl)
              }));
            
            if (parsedProducts.length > 0) {
              setProducts(parsedProducts);
            }
            setIsLoading(false);
          } catch (err) {
            console.error("Error parsing products:", err);
            setError("Failed to parse product data.");
            setIsLoading(false);
          }
        },
        error: (error) => {
          console.error("Error fetching products from Google Sheets:", error);
          setError(error.message);
          setIsLoading(false);
        }
      });
    }
  }, []);

  return { products, isLoading, error };
}
