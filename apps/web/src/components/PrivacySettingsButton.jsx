import React from 'react';

/**
 * Re-opens Google's consent message (Google Privacy & messaging / Funding Choices)
 * so visitors can review or withdraw their ad choices at any time.
 * Falls back to Google's ad settings if the consent message isn't loaded
 * (e.g. outside regions where consent is required, or blocked by an ad blocker).
 */
export default function PrivacySettingsButton({ className = '' }) {
  const open = () => {
    try {
      window.googlefc = window.googlefc || {};
      window.googlefc.callbackQueue = window.googlefc.callbackQueue || [];
      if (typeof window.googlefc.showRevocationMessage === 'function') {
        window.googlefc.showRevocationMessage();
        return;
      }
      window.googlefc.callbackQueue.push({
        CONSENT_DATA_READY: () => window.googlefc.showRevocationMessage(),
      });
      setTimeout(() => {
        if (typeof window.googlefc?.showRevocationMessage !== 'function') {
          window.open('https://adssettings.google.com', '_blank', 'noopener,noreferrer');
        }
      }, 1500);
    } catch {
      window.open('https://adssettings.google.com', '_blank', 'noopener,noreferrer');
    }
  };
  return (
    <button type="button" onClick={open} className={className}>
      Privacy Settings
    </button>
  );
}
