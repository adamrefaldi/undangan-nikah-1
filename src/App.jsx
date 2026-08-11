import React, { useState, useEffect } from 'react';
import { CoverModal } from './components/cover/CoverModal';
import { MainLayout } from './layouts/MainLayout';

export default function App() {
  const [isCoverOpen, setIsCoverOpen] = useState(true);

  // Lock background scrolling while Cover Modal is open
  useEffect(() => {
    if (isCoverOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isCoverOpen]);

  return (
    <div className="relative min-h-screen bg-stone-950 font-sans selection:bg-amber-200/30 selection:text-white">
      {/* Interactive Cover Overlay */}
      <CoverModal
        isOpen={isCoverOpen}
        onOpen={() => setIsCoverOpen(false)}
      />

      {/* Main Invitation Content */}
      <MainLayout />
    </div>
  );
}
