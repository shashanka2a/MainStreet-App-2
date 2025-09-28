'use client'

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import LandingPage from "./components/LandingPage";
import BookingFlow from "./components/BookingFlow";
import AdminDashboard from "./components/AdminDashboard";
import OnboardingFlow from "./components/OnboardingFlow";
import WelcomeLoadingScreen from "./components/WelcomeLoadingScreen";
import { Favicon } from "./components/Favicon";

export default function Home() {
  const [currentPage, setCurrentPage] = useState<'landing' | 'booking' | 'admin' | 'onboarding' | 'welcome-loading'>('landing');

  const handleNavigate = (page: string) => {
    // Show loading screen when navigating to onboarding from landing
    if (page === 'onboarding' && currentPage === 'landing') {
      setCurrentPage('welcome-loading');
    } else {
      setCurrentPage(page as 'landing' | 'booking' | 'admin' | 'onboarding' | 'welcome-loading');
    }
  };

  const handleWelcomeComplete = () => {
    setCurrentPage('onboarding');
  };

  return (
    <div className="size-full">
      <Favicon />
      <AnimatePresence mode="wait">
        {currentPage === 'landing' && (
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <LandingPage onNavigate={handleNavigate} />
          </motion.div>
        )}
        {currentPage === 'booking' && (
          <motion.div
            key="booking"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <BookingFlow onNavigate={handleNavigate} />
          </motion.div>
        )}
        {currentPage === 'admin' && (
          <motion.div
            key="admin"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <AdminDashboard onNavigate={handleNavigate} />
          </motion.div>
        )}

        {currentPage === 'welcome-loading' && (
          <motion.div
            key="welcome-loading"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.4 }}
          >
            <WelcomeLoadingScreen onComplete={handleWelcomeComplete} />
          </motion.div>
        )}

        {currentPage === 'onboarding' && (
          <motion.div
            key="onboarding"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            <OnboardingFlow onNavigate={handleNavigate} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
