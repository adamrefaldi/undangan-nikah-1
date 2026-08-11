import React, { useState, useEffect } from 'react';
import { CoverModal } from './components/cover/CoverModal';
import { MainLayout } from './layouts/MainLayout';
import { AudioPlayer } from './components/audio/AudioPlayer';

export default function App() {
  const [isCoverOpen, setIsCoverOpen] = useState(true);
  const [shouldPlayAudio, setShouldPlayAudio] = useState(false);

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

  const handleOpenInvitation = () => {
    setIsCoverOpen(false);
    setShouldPlayAudio(true);
  };

  return (
    <div className="relative min-h-screen bg-stone-950 font-sans selection:bg-amber-200/30 selection:text-white">
      {/* Floating Audio Player Component */}
      <AudioPlayer shouldPlay={shouldPlayAudio} />

      {/* Interactive Cover Overlay */}
      <CoverModal
        isOpen={isCoverOpen}
        onOpen={handleOpenInvitation}
      />

      {/* Main Invitation Content */}
      <MainLayout />
    </div>
  );
}
