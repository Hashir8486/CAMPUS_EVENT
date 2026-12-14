import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { MotionConfig, AnimatePresence, motion } from 'framer-motion';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { MobileNav } from './components/MobileNav';
import { Footer } from './components/Footer';
import { RegistrationModal } from './components/RegistrationModal';
import { Toast } from './components/Toast';
import { CustomCursor } from './components/CustomCursor';

// Route-level code splitting for fast initial paint
const Home = lazy(() => import('./pages/Home').then((m) => ({ default: m.Home })));
const Events = lazy(() => import('./pages/Events').then((m) => ({ default: m.Events })));
const EventDetail = lazy(() => import('./pages/EventDetail').then((m) => ({ default: m.EventDetail })));
const Dashboard = lazy(() => import('./pages/Dashboard').then((m) => ({ default: m.Dashboard })));
const Organizer = lazy(() => import('./pages/Organizer').then((m) => ({ default: m.Organizer })));
const Clubs = lazy(() => import('./pages/Clubs').then((m) => ({ default: m.Clubs })));
const ClubDetail = lazy(() => import('./pages/ClubDetail').then((m) => ({ default: m.ClubDetail })));
const CalendarPage = lazy(() => import('./pages/CalendarPage').then((m) => ({ default: m.CalendarPage })));
const About = lazy(() => import('./pages/About').then((m) => ({ default: m.About })));
const Contact = lazy(() => import('./pages/Contact').then((m) => ({ default: m.Contact })));
const Gallery = lazy(() => import('./pages/Gallery').then((m) => ({ default: m.Gallery })));
const NotFound = lazy(() => import('./pages/NotFound').then((m) => ({ default: m.NotFound })));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function PageLoader() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-20 text-center font-mono text-xs font-bold uppercase text-ink-muted">
      <div className="inline-block border-2 border-ink bg-paper-card px-5 py-3 shadow-hard-xs">
        LOADING CAMPUS PRESS EDITION...
      </div>
    </div>
  );
}

function AppShell() {
  const location = useLocation();
  const {
    activeRegisterEvent,
    closeRegistrationModal,
    registerTicket,
    toast,
    dismissToast,
  } = useApp();

  return (
    <div className="min-h-screen flex flex-col bg-paper text-ink relative">
      <div className="paper-grain-overlay" aria-hidden="true" />
      <CustomCursor />
      <ScrollToTop />
      <Navbar />

      <main id="main-content" className="flex-1">
        <Suspense fallback={<PageLoader />}>
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16 }}
            >
              <Routes location={location}>
                <Route path="/" element={<Home />} />
                <Route path="/events" element={<Events />} />
                <Route path="/events/:id" element={<EventDetail />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/organizer" element={<Organizer />} />
                <Route path="/clubs" element={<Clubs />} />
                <Route path="/clubs/:id" element={<ClubDetail />} />
                <Route path="/calendar" element={<CalendarPage />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/gallery" element={<Gallery />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </motion.div>
          </AnimatePresence>
        </Suspense>
      </main>

      <Footer />
      <MobileNav />

      {activeRegisterEvent && (
        <RegistrationModal
          event={activeRegisterEvent}
          onClose={closeRegistrationModal}
          onConfirm={registerTicket}
        />
      )}

      <Toast toast={toast} onClose={dismissToast} />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AppProvider>
          <AppShell />
        </AppProvider>
      </BrowserRouter>
    </MotionConfig>
  );
}
