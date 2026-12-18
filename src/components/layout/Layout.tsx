import { useEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { AnnouncementBar } from './AnnouncementBar';
import { Header } from './Header';
import { Footer } from './Footer';
import { CartDrawer } from '../cart/CartDrawer';
import { SearchModal } from '../common/SearchModal';
import { ChatbotWidget } from '../chatbot/ChatbotWidget';
import { WhatsAppButton } from '../common/WhatsAppButton';

export function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#181715]">
      <AnnouncementBar />
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <CartDrawer />
      <SearchModal />
      <WhatsAppButton />
      <ChatbotWidget />
    </div>
  );
}
