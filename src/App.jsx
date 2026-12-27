import { useCallback, useEffect, useLayoutEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { BrowserRouter, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Hero from './sections/Hero';
import TrustHighlights from './sections/TrustHighlights';
import About from './sections/About';
import Services from './sections/Services';
import Experience from './sections/Experience';
import Fleet from './sections/Fleet';
import Workforce from './sections/Workforce';
import VisionMission from './sections/VisionMission';
import Safety from './sections/Safety';
import WhyChooseUs from './sections/WhyChooseUs';
import Contact from './sections/Contact';

const ROUTE_TO_SECTION = {
  '/': 'home',
  '/about': 'about',
  '/services': 'services',
  '/experience': 'experience',
  '/fleet': 'fleet',
  '/workforce': 'workforce',
  '/contact': 'contact',
};

function CorporateWebsite() {
  const [preselectedService, setPreselectedService] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  // Guarantee instant landing at Hero section when the root page loads
  useLayoutEffect(() => {
    if (location.pathname === '/') {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
  }, [location.pathname]);

  const scrollToSection = useCallback((sectionId) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleNavigateSection = useCallback(
    (sectionId) => {
      if (location.pathname !== '/') {
        navigate('/');
        setTimeout(() => scrollToSection(sectionId), 60);
      } else {
        scrollToSection(sectionId);
      }
    },
    [location.pathname, navigate, scrollToSection]
  );

  // Support explicit path routes (/about, /services, /fleet, /contact) without restoring stale #hashes on load
  useEffect(() => {
    const mappedSection = ROUTE_TO_SECTION[location.pathname];
    if (mappedSection && mappedSection !== 'home') {
      const timer = setTimeout(() => scrollToSection(mappedSection), 80);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [location.pathname, scrollToSection]);

  const handleSelectServiceEnquiry = useCallback(
    (serviceName) => {
      setPreselectedService(serviceName);
      handleNavigateSection('contact');
    },
    [handleNavigateSection]
  );

  return (
    <MainLayout onNavigateSection={handleNavigateSection}>
      <Hero onNavigateSection={handleNavigateSection} />
      <TrustHighlights />
      <About />
      <Services onSelectServiceEnquiry={handleSelectServiceEnquiry} />
      <Experience />
      <Fleet />
      <Workforce />
      <VisionMission />
      <Safety />
      <WhyChooseUs onNavigateSection={handleNavigateSection} />
      <Contact preselectedService={preselectedService} />
    </MainLayout>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<CorporateWebsite />} />
          <Route path="/about" element={<CorporateWebsite />} />
          <Route path="/services" element={<CorporateWebsite />} />
          <Route path="/experience" element={<CorporateWebsite />} />
          <Route path="/fleet" element={<CorporateWebsite />} />
          <Route path="/workforce" element={<CorporateWebsite />} />
          <Route path="/contact" element={<CorporateWebsite />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  );
}
