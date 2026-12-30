import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';
import CartDrawer from './CartDrawer';
import FlyLayer from './FlyLayer';
import ScrollToTop from './ScrollToTop';
import ChatWidget from './ChatWidget';
import { whatsappHelloUrl } from '../lib/whatsapp';

// Shared shell for every public page.
export default function Layout() {
  const { pathname, hash } = useLocation();

  // Scroll to top on page change, or to the #section if the link has one.
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) return el.scrollIntoView({ behavior: 'smooth' });
    }
    window.scrollTo({ top: 0 });
  }, [pathname, hash]);

  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <div className="h-14 bg-cream" aria-hidden />
      <Footer />
      <CartDrawer />
      <FlyLayer />
      <ScrollToTop />
      <ChatWidget />

      {/* Floating WhatsApp quick-order button (aligned on the exact same row as AI chatbot) */}
      <a
        href={whatsappHelloUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat or order on WhatsApp"
        className="fixed bottom-20 left-4 z-40 grid h-12 w-12 place-items-center rounded-full bg-[#25D366] text-white shadow-lift ring-2 ring-white transition hover:scale-105 hover:brightness-95 sm:left-6 sm:h-14 sm:w-14"
      >
        <MessageCircle className="h-6 w-6 fill-white/15 sm:h-7 sm:w-7" />
      </a>
    </>
  );
}
