// Absurd Arena: Firebase app + analytics, bundled so no Firebase file is fetched from another site.
import { initializeApp } from 'firebase/app';
import { initializeAnalytics, logEvent, setUserProperties } from 'firebase/analytics';
window.AAFB = { initializeApp, initializeAnalytics, logEvent, setUserProperties };
