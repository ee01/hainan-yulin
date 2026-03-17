import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Check, Mail, Phone } from 'lucide-react';
import { useProducts } from '../hooks/useProducts';

export default function ProductDetail() {
  const { id } = useParams();
  const { products, isLoading } = useProducts();
  
  const product = products.find(p => p.id === id);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Product Not Found</h2>
        <Link to="/products" className="text-blue-600 hover:underline flex items-center">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/products" className="inline-flex items-center text-slate-500 hover:text-blue-600 mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Products
        </Link>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Image Gallery Area */}
            <div className="bg-slate-100 p-8 flex items-center justify-center">
              <img 
                src={product.imageUrl} 
                alt={product.name} 
                className="max-w-full h-auto rounded-lg shadow-md object-cover aspect-square"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Product Info Area */}
            <div className="p-8 lg:p-12 flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-bold text-blue-600 uppercase tracking-wider bg-blue-50 px-3 py-1 rounded-full">
                  {product.category}
                </span>
                <span className="text-sm font-medium text-slate-500">Brand: <strong className="text-slate-900">{product.brand}</strong></span>
              </div>
              
              <h1 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">{product.name}</h1>
              
              <div className="prose prose-slate mb-8">
                <p className="text-lg text-slate-600 leading-relaxed">
                  {product.description}
                </p>
              </div>

              {product.details && product.details.length > 0 && (
                <div className="mb-10">
                  <h3 className="text-lg font-bold text-slate-900 mb-4">Key Features</h3>
                  <ul className="space-y-3">
                    {product.details.map((detail, idx) => (
                      <li key={idx} className="flex items-start">
                        <Check className="w-5 h-5 text-emerald-500 mr-3 shrink-0 mt-0.5" />
                        <span className="text-slate-600">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-auto pt-8 border-t border-slate-100">
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4">Inquire About This Product</h3>
                <div className="flex flex-col sm:flex-row gap-4">
                  <a href={`mailto:davidwo@163.com?subject=Inquiry about ${product.name}`} className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md font-medium flex items-center justify-center transition-colors">
                    <Mail className="w-5 h-5 mr-2" /> Email Inquiry
                  </a>
                  <a href="tel:008618616215706" className="flex-1 bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 px-6 py-3 rounded-md font-medium flex items-center justify-center transition-colors">
                    <Phone className="w-5 h-5 mr-2" /> Call Us
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
