import React, { useState } from 'react';
import CameraView from './components/CameraView';
import AudioPlayer from './components/AudioPlayer';
import StarBackground from './components/StarBackground';

function App() {
  const [currentAudio, setCurrentAudio] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleGesture = async () => {
    if (isPlaying) return;

    try {
      // Fetch random audio from backend
      const response = await fetch('http://localhost:8000/random-audio');
      if (response.ok) {
        const data = await response.json();
        setCurrentAudio(data.url);
        setIsPlaying(true);
      } else {
        console.error("Failed to fetch audio");
      }
    } catch (error) {
      console.error("Error fetching audio:", error);
    }
  };

  const handleAudioEnded = () => {
    setIsPlaying(false);
    setCurrentAudio(null);
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-[#0f0c29] via-[#302b63] to-[#24243e] flex flex-col items-center justify-center p-4 overflow-hidden text-white font-sans">
      <StarBackground />

      <div className="z-10 flex flex-col items-center w-full max-w-4xl gap-8">
        <header className="text-center animate-fade-in-down">
          <h1 className="text-5xl md:text-7xl font-extrabold text-cyan-400 drop-shadow-[0_0_15px_rgba(34,211,238,0.8)] mb-4 tracking-tight flex justify-center flex-wrap gap-x-2">
            {"Ganesh hand gesture".split("").map((char, index) => (
              <span
                key={index}
                className="inline-block animate-wave"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {char === " " ? "\u00A0" : char}
              </span>
            ))}
          </h1>
          <p className="text-gray-300 text-xl font-light tracking-wide">
            Show your <span className="text-cyan-400 font-semibold">Palm</span> to drop the beat
          </p>
        </header>

        <main className="w-full flex flex-col items-center gap-8">
          <div className={`relative transition-all duration-700 transform ${isPlaying ? 'scale-105 shadow-[0_0_80px_rgba(236,72,153,0.6)]' : 'hover:scale-[1.02] shadow-[0_0_40px_rgba(56,189,248,0.3)]'} rounded-3xl p-1 bg-gradient-to-br from-cyan-500 via-purple-500 to-pink-500`}>
            <div className="bg-gray-900 rounded-[22px] overflow-hidden">
              <CameraView onGestureDetected={handleGesture} />
            </div>
          </div>

          <div className="h-12 flex items-center justify-center">
            {isPlaying && (
              <div className="flex items-center gap-2 animate-pulse">
                <span className="block w-2 h-6 bg-cyan-400 rounded-full animate-[bounce_1s_infinite]"></span>
                <span className="block w-2 h-10 bg-purple-500 rounded-full animate-[bounce_1.2s_infinite]"></span>
                <span className="block w-2 h-8 bg-pink-500 rounded-full animate-[bounce_0.8s_infinite]"></span>
                <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-pink-500 ml-2">
                  Playing Audio...
                </span>
              </div>
            )}
          </div>

          <AudioPlayer audioUrl={currentAudio} onEnded={handleAudioEnded} />
        </main>

        <footer className="mt-8 text-gray-500 text-xs tracking-widest uppercase">
          Powered by MediaPipe & FastAPI
        </footer>
      </div>
    </div>
  );
}

export default App;
