import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import BackToTop from '../components/BackToTop';

export default function MainLayout({ children, onNavigateSection }) {
  return (
    <div className="min-h-screen flex flex-col bg-white text-brand-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-brand-lime focus:text-brand-deep focus:px-4 focus:py-2 focus:rounded-lg focus:font-bold"
      >
        Skip to main content
      </a>

      <Navbar onNavigateSection={onNavigateSection} />

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <Footer onNavigateSection={onNavigateSection} />
      <BackToTop />
    </div>
  );
}
