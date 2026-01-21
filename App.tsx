
import React, { useState, useMemo } from 'react';
import Header from './components/Header.tsx';
import ProductCard from './components/ProductCard.tsx';
import CheckoutForm from './components/CheckoutForm.tsx';
import SuccessScreen from './components/SuccessScreen.tsx';
import { PRODUCTS } from './constants.ts';
import { Product, Category } from './types.ts';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<'home' | 'checkout' | 'success'>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [filter, setFilter] = useState<Category | 'Tous'>('Tous');

  const filteredProducts = useMemo(() => {
    if (filter === 'Tous') return PRODUCTS;
    return PRODUCTS.filter(p => p.category === filter);
  }, [filter]);

  const handleProductSelect = (product: Product) => {
    setSelectedProduct(product);
    setCurrentPage('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleHome = () => {
    setCurrentPage('home');
    setSelectedProduct(null);
  };

  const handlePaymentSuccess = () => {
    setCurrentPage('success');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen pb-20 selection:bg-pink-200">
      <Header onHome={handleHome} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        {currentPage === 'home' && (
          <div className="animate-fade-in">
            <div className="relative rounded-[40px] overflow-hidden bg-gradient-to-br from-pink-400 to-pink-600 p-10 mb-12 shadow-2xl">
              <div className="relative z-10 max-w-xl">
                <span className="bg-white/20 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest mb-4 inline-block">Collection 2024</span>
                <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">Tout l'éclat à petit prix.</h2>
                <p className="text-pink-50 mb-8 opacity-90">Découvrez nos bijoux dorés et peluches Stitch à moins de 10€. Profitez aussi de l'iPhone 17 à -50% !</p>
                <button onClick={() => setFilter('Bijoux')} className="bg-white text-pink-600 px-8 py-4 rounded-2xl font-bold shadow-xl hover:scale-105 transition-transform">Explorer Bijoux</button>
              </div>
              <div className="absolute top-0 right-0 w-1/2 h-full hidden lg:block opacity-20">
                <img src="https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover" alt="Luxury Decor" />
              </div>
            </div>

            <div className="flex gap-2 mb-10 overflow-x-auto pb-4 no-scrollbar">
              {['Tous', 'Stitch', 'Bijoux', 'Coques', 'Montres', 'iPhone'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat as any)}
                  className={`px-6 py-2 rounded-full text-sm font-bold transition-all whitespace-nowrap ${
                    filter === cat ? 'bg-pink-500 text-white shadow-lg' : 'bg-white text-gray-500 hover:bg-pink-100'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} onSelect={handleProductSelect} />
              ))}
            </div>
          </div>
        )}

        {currentPage === 'checkout' && selectedProduct && (
          <div className="animate-fade-in">
            <button onClick={handleHome} className="mb-6 flex items-center gap-2 text-pink-500 font-bold hover:gap-3 transition-all">
              ← Retour au catalogue
            </button>
            <CheckoutForm product={selectedProduct} onSuccess={handlePaymentSuccess} />
          </div>
        )}

        {currentPage === 'success' && <SuccessScreen onReset={handleHome} />}
      </main>
    </div>
  );
};

export default App;
