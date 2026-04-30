/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  return (
    <div className="min-h-screen text-[#0ff] flex flex-col pt-12 pb-24 px-4 font-sans static-bg selection:bg-[#f0f] selection:text-[#000]">
      {/* Harsh Contrasting Background Elements */}
      <div className="absolute top-[5%] left-[20%] w-[3px] h-[40vh] bg-[#f0f] opacity-40 mix-blend-screen pointer-events-none skew-x-12 animate-pulse" />
      <div className="absolute bottom-[10%] right-[15%] w-[80vw] h-[2px] bg-[#0ff] opacity-30 mix-blend-screen pointer-events-none skew-y-6" />

      <div className="z-10 flex flex-col items-center flex-1 w-full max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 relative">
          <h1 className="text-6xl md:text-8xl font-sans uppercase font-bold tracking-widest text-[#fff] glitch-text leading-none drop-shadow-[0_0_10px_rgba(0,255,255,0.5)]" data-text="SERPENT_SYS">
            SERPENT_SYS
          </h1>
          <p className="font-mono text-[#f0f] tracking-[0.4em] text-xs md:text-sm uppercase mt-4 bg-[#f0f]/10 px-4 py-2 border border-[#f0f]/50 inline-block">
            [ SECURE TRANSMISSION CHANNEL ]
          </p>
        </div>

        {/* Main Content Area */}
        <div className="w-full flex flex-col xl:flex-row items-center xl:items-start justify-center gap-12 xl:gap-24">
          {/* Audio Player Side */}
          <div className="order-2 xl:order-1 w-full max-w-md xl:w-96 flex flex-col gap-6 transform xl:translate-y-8">
            <MusicPlayer />
            
            {/* Cryptic Terminal Output */}
            <div className="text-[#0ff]/50 font-mono text-[11px] uppercase space-y-1 p-4 border-l-2 border-[#f0f]/30 bg-[#000]/60">
               <p className="animate-pulse">{'>'} LINK_ESTABLISHED...</p>
               <p>{'>'} DECRYPTING AUDIO SIGNAL_</p>
               <p className="text-[#f0f]">{'>'} WARNING: ANOMALY DETECTED</p>
            </div>
          </div>
          
          {/* Game Side */}
          <div className="order-1 xl:order-2 flex justify-center w-full max-w-lg xl:max-w-xl xl:flex-1 relative">
            <SnakeGame />
          </div>
        </div>
      </div>
    </div>
  );
}

