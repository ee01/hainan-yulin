import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, Info, ArrowRight } from 'lucide-react';
import { useProducts, GOOGLE_SHEETS_CSV_URL } from '../hooks/useProducts';

export default function Products() {
  const { products, isLoading, error } = useProducts();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('All');

  const brands = ['All', ...Array.from(new Set(products.map(p => p.brand)))];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesBrand = selectedBrand === 'All' || product.brand === selectedBrand;
    return matchesSearch && matchesBrand;
  });

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header & Admin Notice */}
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-slate-900 mb-4">Our Products</h1>
          
          {/* Admin Tip Box - Only show if not configured yet */}
          {!GOOGLE_SHEETS_CSV_URL && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-start">
              <Info className="w-5 h-5 text-blue-600 mt-0.5 mr-3 shrink-0" />
              <div>
                <h4 className="font-semibold text-blue-900">Admin Tip: Easy Product Management</h4>
                <p className="text-sm text-blue-800 mt-1">
                  To easily manage products without a complex database, we recommend using <strong>Google Sheets</strong>. 
                  Simply create a spreadsheet with columns: <code>id, name, category, brand, description, details, imageUrl</code>. 
                  Publish it to the web as a CSV, and paste the link into <code>src/hooks/useProducts.ts</code>.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Filters */}
        <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200 mb-8 flex flex-col sm:flex-row gap-4 justify-between items-center">
          <div className="relative w-full sm:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search products..." 
              className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="flex items-center w-full sm:w-auto">
            <Filter className="w-5 h-5 text-slate-400 mr-2" />
            <select 
              className="w-full sm:w-auto border border-slate-300 rounded-md py-2 pl-3 pr-8 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
            >
              {brands.map(brand => (
                <option key={brand} value={brand}>{brand}</option>
              ))}
            </select>
          </div>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 p-4 rounded-md mb-8">
            Error loading products: {error}
          </div>
        )}

        {/* Product Grid */}
        {isLoading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map(product => (
              <Link to={`/products/${product.id}`} key={product.id} className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-lg transition-shadow group flex flex-col">
                <div className="aspect-[4/3] bg-slate-100 relative overflow-hidden">
                  <img 
                    src={product.imageUrl} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded text-xs font-bold text-slate-700 shadow-sm">
                    {product.brand}
                  </div>
                </div>
                <div className="p-5 flex flex-col flex-grow">
                  <div className="text-xs text-blue-600 font-semibold uppercase tracking-wider mb-1">{product.category}</div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2 line-clamp-2">{product.name}</h3>
                  <p className="text-slate-500 text-sm line-clamp-2 mb-4 flex-grow">{product.description}</p>
                  <div className="mt-auto pt-4 border-t border-slate-100 flex items-center text-blue-600 font-medium text-sm group-hover:text-blue-700">
                    View Details <ArrowRight className="w-4 h-4 ml-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {filteredProducts.length === 0 && !isLoading && !error && (
          <div className="text-center py-20">
            <p className="text-slate-500 text-lg">No products found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
}
