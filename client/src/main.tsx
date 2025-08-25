import { createRoot, hydrateRoot } from "react-dom/client";
import { lazy, Suspense } from "react";
import App from "./App";
import "./index.css";
import { AuthProvider } from "./contexts/AuthContext";

// Enable React Concurrent Mode features
const rootElement = document.getElementById("root");

if (rootElement) {
  // Use hydrateRoot for SSR if needed, otherwise createRoot
  if (rootElement.hasChildNodes()) {
    hydrateRoot(rootElement, (
      <AuthProvider>
        <App />
      </AuthProvider>
    ));
  } else {
    createRoot(rootElement).render(
      <AuthProvider>
        <App />
      </AuthProvider>
    );
  }
}

// Report web vitals for performance monitoring
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then((registration) => {
        console.log('SW registered: ', registration);
      })
      .catch((registrationError) => {
        console.log('SW registration failed: ', registrationError);
      });
  });
}

// Performance monitoring
if ('performance' in window) {
  window.addEventListener('load', () => {
    setTimeout(() => {
      const perfData = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
      if (perfData) {
        console.log('Page Load Time:', perfData.loadEventEnd - perfData.loadEventStart, 'ms');
        console.log('DOM Content Loaded Time:', perfData.domContentLoadedEventEnd - perfData.domContentLoadedEventStart, 'ms');
      }
    }, 0);
  });
}
