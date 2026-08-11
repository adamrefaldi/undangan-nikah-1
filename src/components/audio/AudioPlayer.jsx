import React, { useEffect, useRef, useState } from 'react';
import { Music, Pause, Play, Disc } from 'lucide-react';

export function AudioPlayer({ shouldPlay = false }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  // Source audio (Royalty-free wedding/romantic background audio fallback)
  const audioSrc = "https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=wedding-romantic-background-112349.mp3";

  // Trigger autoplay when parent notifies user opened cover
  useEffect(() => {
    if (shouldPlay && audioRef.current && !isPlaying && !hasInteracted) {
      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
          setHasInteracted(true);
        })
        .catch((err) => {
          console.log("Autoplay blocked or waiting user action:", err);
        });
    }
  }, [shouldPlay, isPlaying, hasInteracted]);

  const togglePlay = () => {
    setHasInteracted(true);
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch((err) => {
          console.error("Audio playback error:", err);
        });
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex items-center justify-center">
      {/* Hidden HTML5 Audio Element */}
      <audio
        ref={audioRef}
        src={audioSrc}
        loop
        preload="auto"
      />

      {/* Floating Audio Control Button */}
      <button
        onClick={togglePlay}
        aria-label={isPlaying ? "Mute / Pause Music" : "Play Music"}
        className={`group relative flex items-center justify-center w-12 h-12 md:w-14 md:h-14 rounded-full bg-stone-900/80 hover:bg-stone-900 border border-amber-200/40 hover:border-amber-200/80 text-amber-200 backdrop-blur-md shadow-2xl transition-all duration-300 active:scale-95 cursor-pointer ${
          isPlaying ? "shadow-amber-500/20" : ""
        }`}
      >
        {/* Pulsing ring visual when playing */}
        {isPlaying && (
          <span className="absolute inset-0 rounded-full bg-amber-200/20 animate-ping opacity-75 pointer-events-none" />
        )}

        {/* Spinning Vinyl Disc / Music Icon */}
        <div className={`relative flex items-center justify-center transition-transform duration-500 ${isPlaying ? "animate-spin" : ""}`} style={{ animationDuration: '4s' }}>
          <Disc className="w-6 h-6 md:w-7 md:h-7 opacity-90 group-hover:scale-110 transition-transform" />
        </div>

        {/* Center overlay indicator for Play/Pause state */}
        <div className="absolute inset-0 flex items-center justify-center bg-stone-950/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
          {isPlaying ? (
            <Pause className="w-5 h-5 text-amber-200 fill-amber-200/40" />
          ) : (
            <Play className="w-5 h-5 text-amber-200 fill-amber-200/40 ml-0.5" />
          )}
        </div>
      </button>
    </div>
  );
}
