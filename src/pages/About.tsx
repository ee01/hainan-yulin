import { Link } from 'react-router-dom';
import { ArrowRight, Globe2, ShieldCheck, Wrench } from 'lucide-react';

export default function About() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop" 
            alt="Industrial Background" 
            className="w-full h-full object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 leading-tight">
              Premium Industrial <span className="text-blue-500">Transmission & Brake</span> Solutions
            </h1>
            <p className="text-lg md:text-xl text-slate-300 mb-10 leading-relaxed">
              Decades of expertise in supplying top-tier bearings, linear guides, and industrial components to OEM manufacturers worldwide.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/products" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-md font-medium text-lg transition-colors flex items-center">
                Explore Products <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link to="/contact" className="bg-white/10 hover:bg-white/20 text-white border border-white/20 px-8 py-4 rounded-md font-medium text-lg transition-colors">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">About Hainan Yulin</h2>
              <div className="space-y-6 text-slate-600 text-lg leading-relaxed">
                <p>
                  Hainan Yulin Import & Export Trading Co.,Ltd is located in Jiyang District, Sanya, Hainan Province, China. Hainan is a new Pilot Free Trade Zone, opening to all of the world.
                </p>
                <p>
                  Established in 2021, our professional team members possess decades of transmission and brake industrial working experience. Many of our experts have spent years working directly with brand parties or authorized distributors.
                </p>
                <p>
                  We proudly distribute renowned brands such as <strong>SKF, Schaeffler, NSK, THK, Timken, Gates, Optibelt, Snap-on, Carlisle</strong>, and more.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img src="https://images.unsplash.com/photo-1530124566582-a618bc2615dc?q=80&w=1000&auto=format&fit=crop" alt="Bearings" className="rounded-lg shadow-md w-full h-64 object-cover" referrerPolicy="no-referrer" />
              <img src="https://images.unsplash.com/photo-1565891741441-64926e441838?q=80&w=1000&auto=format&fit=crop" alt="Industrial Machinery" className="rounded-lg shadow-md w-full h-64 object-cover mt-8" referrerPolicy="no-referrer" />
            </div>
          </div>
        </div>
      </section>

      {/* Industries & Products Overview */}
      <section className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Our Expertise</h2>
            <p className="text-lg text-slate-600">Serving hundreds of OEM manufacturers and retailers with a wide range of regular and specialized MRO products.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100">
              <div className="w-14 h-14 bg-blue-50 rounded-lg flex items-center justify-center mb-6">
                <Wrench className="w-7 h-7 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Extensive Product Range</h3>
              <p className="text-slate-600">Bearings, linear guides, ball screws, blocks, chains, couplings, belts, lubricants, tools, oil seals, gears, pulleys, brake pads/blocks, calipers, etc.</p>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100">
              <div className="w-14 h-14 bg-emerald-50 rounded-lg flex items-center justify-center mb-6">
                <Globe2 className="w-7 h-7 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Global Sourcing</h3>
              <p className="text-slate-600">We establish long-term cooperation to meet customers' differential demands, frequently importing relevant products from overseas markets.</p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100">
              <div className="w-14 h-14 bg-purple-50 rounded-lg flex items-center justify-center mb-6">
                <ShieldCheck className="w-7 h-7 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Applied Industries</h3>
              <p className="text-slate-600">Automotive, industrial, agricultural, electrical vehicles, AI, aerospace, marine, precision machines, mining, milling, cement, textile, and food/beverage.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
