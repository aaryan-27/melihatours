import { useEffect } from 'react';
import { useLocation, Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FloatingWhatsApp from '../components/FloatingWhatsApp';
import MobileBottomCTA from '../components/MobileBottomCTA';

const MainLayout = () => {
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-primary text-snow">
      <Navbar />
      <main className={`flex-1 pb-20 md:pb-0 ${isHome ? '' : 'pt-[84px] md:pt-[104px]'}`}>
        <Outlet />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <MobileBottomCTA />
    </div>
  );
};

export default MainLayout;
