'use client'

import { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import { Check, Settings, Calendar, CreditCard, Bell } from "lucide-react";
import Logo from "./Logo";

interface WelcomeLoadingScreenProps {
  onComplete: () => void;
}

export default function WelcomeLoadingScreen({ onComplete }: WelcomeLoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);

  const steps = useMemo(() => [
    { icon: Settings, label: "Initializing your workspace", delay: 500 },
    { icon: Calendar, label: "Setting up calendar integration", delay: 800 },
    { icon: CreditCard, label: "Configuring payment processing", delay: 1000 },
    { icon: Bell, label: "Preparing notification system", delay: 1200 },
  ], []);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 500);
          return 100;
        }
        return prev + 2;
      });
    }, 50);

    return () => clearInterval(timer);
  }, [onComplete]);

  useEffect(() => {
    steps.forEach((step, index) => {
      setTimeout(() => {
        setCurrentStep(index + 1);
      }, step.delay);
    });
  }, [steps]);

  // Particle animation
  const particles = Array.from({ length: 20 }, (_, i) => (
    <motion.div
      key={i}
      className="absolute w-1 h-1 bg-blue-200 rounded-full"
      initial={{ 
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        opacity: 0
      }}
      animate={{
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        opacity: [0, 1, 0],
      }}
      transition={{
        duration: 3,
        repeat: Infinity,
        delay: Math.random() * 2,
      }}
    />
  ));

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4 relative overflow-hidden">
      {/* Animated particles */}
      <div className="absolute inset-0 pointer-events-none">{particles}</div>

      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-md relative z-10"
      >
        {/* Animated Logo */}
        <motion.div
          initial={{ scale: 0.8, rotate: -10 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ 
            duration: 0.6,
            type: "spring",
            stiffness: 200,
            damping: 15
          }}
          className="mb-8"
        >
          <Logo className="h-16 w-auto mx-auto" />
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-3xl font-bold text-gray-900 mb-4"
        >
          Welcome to MainStreet
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-gray-600 mb-8"
        >
          Setting up your business operating system...
        </motion.p>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
            <motion.div 
              className="bg-primary h-2 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
          <div className="text-sm text-gray-500">{progress}% Complete</div>
        </div>

        {/* Setup Steps */}
        <div className="space-y-3">
          {steps.map((step, index) => {
            const StepIcon = step.icon;
            const isActive = currentStep > index;
            const isCurrent = currentStep === index + 1;
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ 
                  opacity: isCurrent || isActive ? 1 : 0.5,
                  x: 0,
                  scale: isCurrent ? 1.05 : 1
                }}
                transition={{ delay: 0.7 + (index * 0.1) }}
                className={`flex items-center justify-center space-x-3 p-3 rounded-lg transition-all duration-300 ${
                  isCurrent ? 'bg-white shadow-sm' : ''
                }`}
              >
                <motion.div
                  animate={{
                    rotate: isCurrent ? 360 : 0,
                    scale: isActive ? 1.1 : 1
                  }}
                  transition={{ duration: 0.3 }}
                  className={`p-2 rounded-full ${
                    isActive 
                      ? 'bg-green-100 text-green-600' 
                      : isCurrent 
                      ? 'bg-blue-100 text-blue-600'
                      : 'bg-gray-100 text-gray-400'
                  }`}
                >
                  {isActive ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <StepIcon className="h-4 w-4" />
                  )}
                </motion.div>
                <span className={`text-sm ${
                  isActive ? 'text-green-600' : isCurrent ? 'text-blue-600' : 'text-gray-500'
                }`}>
                  {step.label}
                </span>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}