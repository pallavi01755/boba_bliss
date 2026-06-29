import { useState } from 'react';
import { CartProvider } from './lib/cart';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import MenuPage from './pages/MenuPage';
import ContactPage from './pages/ContactPage';
import CartPage from './pages/CartPage';
import AdminPage from './pages/AdminPage';

type Page = 'home' | 'menu' | 'contact' | 'cart' | 'admin';

export default function App() {
  const [page, setPage] = useState<Page>('home');

  function navigate(p: string) {
    setPage(p as Page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <CartProvider>
      {page !== 'admin' && (
        <Navbar currentPage={page} onNavigate={navigate} />
      )}
      {page === 'home' && <HomePage onNavigate={navigate} />}
      {page === 'menu' && <MenuPage />}
      {page === 'contact' && <ContactPage />}
      {page === 'cart' && <CartPage onNavigate={navigate} />}
      {page === 'admin' && (
        <div>
          <div className="fixed top-0 left-0 right-0 z-50 bg-slate-900 px-4 py-3 flex items-center justify-between">
            <span className="text-white font-bold text-lg">BobaBliss Admin</span>
            <button
              onClick={() => navigate('home')}
              className="text-gray-400 hover:text-white text-sm transition-colors"
            >
              Exit Admin
            </button>
          </div>
          <AdminPage />
        </div>
      )}

      {/* Hidden admin link in footer area */}
      {page !== 'admin' && (
        <div className="fixed bottom-4 right-4 z-50">
          <button
            onClick={() => navigate('admin')}
            className="bg-gray-800/80 backdrop-blur hover:bg-gray-900 text-gray-300 hover:text-white text-xs px-3 py-1.5 rounded-lg transition-colors shadow-lg"
          >
            Admin
          </button>
        </div>
      )}
    </CartProvider>
  );
}
