'use client'

import React, { useEffect } from 'react';

export function Favicon() {
  useEffect(() => {
    // Create the favicon SVG
    const faviconSvg = `
      <svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
        <rect x="4" y="12" width="6" height="24" rx="1" fill="#2563EB" />
        <rect x="12" y="8" width="6" height="28" rx="1" fill="#3B82F6" />
        <rect x="20" y="8" width="6" height="28" rx="1" fill="#3B82F6" />
        <rect x="28" y="12" width="6" height="24" rx="1" fill="#2563EB" />
        <rect x="0" y="32" width="40" height="2" rx="1" fill="#E5E7EB" />
        <rect x="6" y="34" width="28" height="1" rx="0.5" fill="#D1D5DB" />
        <circle cx="10" cy="20" r="1.5" fill="#60A5FA" />
        <circle cx="20" cy="16" r="1.5" fill="#60A5FA" />
        <circle cx="26" cy="16" r="1.5" fill="#60A5FA" />
        <circle cx="30" cy="20" r="1.5" fill="#60A5FA" />
        <line x1="10" y1="20" x2="20" y2="16" stroke="#93C5FD" stroke-width="0.5" opacity="0.6" />
        <line x1="20" y1="16" x2="26" y2="16" stroke="#93C5FD" stroke-width="0.5" opacity="0.6" />
        <line x1="26" y1="16" x2="30" y2="20" stroke="#93C5FD" stroke-width="0.5" opacity="0.6" />
      </svg>
    `;

    // Convert SVG to data URL
    const faviconUrl = `data:image/svg+xml,${encodeURIComponent(faviconSvg)}`;

    // Remove existing favicon if any
    const existingFavicon = document.head.querySelector('link[rel="icon"]');
    if (existingFavicon) {
      existingFavicon.remove();
    }

    // Add new favicon
    const favicon = document.createElement('link');
    favicon.rel = 'icon';
    favicon.type = 'image/svg+xml';
    favicon.href = faviconUrl;
    document.head.appendChild(favicon);

    // Also set the title
    document.title = 'MainStreet - The Operating System for Local Business';

    // Cleanup function
    return () => {
      const currentFavicon = document.head.querySelector('link[rel="icon"]') as HTMLLinkElement;
      if (currentFavicon && currentFavicon.href === faviconUrl) {
        currentFavicon.remove();
      }
    };
  }, []);

  return null; // This component doesn't render anything visible
}

export default Favicon;