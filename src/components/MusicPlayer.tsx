import { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX, Disc3 } from 'lucide-react';

const TRACKS = [
  { id: 1, title: 'Synthetica', artist: 'Auto-Gen Core Alpha', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
  { id: 2, title: 'Neon Grid (Night Mode)', artist: 'Auto-Gen Core Beta', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' },
  { id: 3, title: 'Cyber Protocol', artist: 'Auto-Gen Core Gamma', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' },
];

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.6);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);

  const currentTrack = TRACKS[currentTrackIndex];

  // Sync volume with audio element
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(console.error);
      }
      setIsPlaying(!isPlaying);
    }
  };

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.load();
      if (isPlaying) {
        audioRef.current.play().catch(console.error);
      }
    }
  }, [currentTrackIndex, isPlaying]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setProgress(audioRef.current.currentTime);
      setDuration(audioRef.current.duration || 0);
    }
  };

  const formatTime = (time: number) => {
    if (isNaN(time)) return '0:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };
  
  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = Number(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = time;
      setProgress(time);
    }
  };

  const handleTrackEnd = () => {
    nextTrack();
  };

  return (
    <div className="w-full flex-shrink-0 bg-[#000] border-2 border-[#f0f] rounded-none p-6 shadow-[8px_8px_0_rgba(0,255,255,0.4)] relative overflow-hidden group">
      {/* Decorative Glitch inside player */}
      <div className="absolute top-0 right-[-10px] w-full h-[2px] bg-[#0ff] opacity-50 group-hover:animate-pulse pointer-events-none" />
      <div className="absolute bottom-0 left-[10px] w-[50%] h-[1px] bg-[#f0f] opacity-80 pointer-events-none" />

      {/* Hidden Audio Element */}
      <audio 
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleTrackEnd}
        onLoadedMetadata={handleTimeUpdate}
        crossOrigin="anonymous"
      />

      {/* Now Playing Info */}
      <div className="flex items-center gap-4 mb-6 relative">
        <div className={`relative w-16 h-16 bg-[#0ff] flex items-center justify-center flex-shrink-0 border-2 border-[#f0f] transition-transform ${isPlaying ? 'rotate-1' : 'rotate-[-2deg]'}`}>
           <Disc3 className={`w-8 h-8 text-[#000] ${isPlaying ? 'animate-[spin_1s_steps(4)_infinite]' : ''}`} />
        </div>
        <div className="min-w-0 flex-1">
           <div className="text-[10px] font-mono text-[#0ff] tracking-widest uppercase mb-1 flex items-center gap-2">
             <span className="relative flex h-2 w-2">
                {isPlaying && <span className="animate-ping absolute inline-flex h-full w-full bg-[#f0f] opacity-75"></span>}
                <span className={`relative inline-flex h-2 w-2 ${isPlaying ? 'bg-[#f0f]' : 'bg-[#0ff]'}`}></span>
             </span>
             {isPlaying ? 'ACTIVE_STREAM' : 'STANDBY'}
           </div>
           <h3 className="text-xl uppercase font-sans font-bold text-[#fff] truncate glitch-text" data-text={currentTrack.title}>
             {currentTrack.title}
           </h3>
           <p className="text-sm font-mono text-[#f0f] truncate mt-0.5 uppercase tracking-wide">
             {currentTrack.artist}
           </p>
        </div>
      </div>

      {/* Scrubber */}
      <div className="mb-6 group/scrub">
        <input 
           type="range"
           min="0"
           max={duration || 100}
           value={progress}
           onChange={handleSeek}
           className="w-full h-2 bg-[#020202] border border-[#0ff]/30 appearance-none cursor-crosshair focus:outline-none focus:border-[#f0f]"
           style={{
             backgroundImage: `linear-gradient(to right, #0ff ${(progress / (duration || 1)) * 100}%, transparent 0)`
           }}
        />
        <div className="flex justify-between items-center text-[11px] font-mono text-[#0ff]/70 mt-2 uppercase">
          <span>{formatTime(progress)}</span>
          <span className="text-[#f0f]/70">{formatTime(duration)}</span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between">
        <div className="w-8 hidden sm:block" />

        <div className="flex items-center gap-4">
          <button 
             onClick={prevTrack}
             className="text-[#0ff] hover:text-[#f0f] hover:bg-[#0ff]/10 border border-transparent hover:border-[#f0f] p-2 transition-colors focus:outline-none"
             aria-label="Previous track"
          >
            <SkipBack className="w-5 h-5 fill-current" />
          </button>
          <button 
             onClick={togglePlay}
             className="w-12 h-12 flex items-center justify-center bg-[#f0f] text-[#000] hover:bg-[#0ff] border-2 border-[#fff] transition-colors focus:outline-none hover:scale-105 active:scale-95"
             aria-label={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current ml-1" />}
          </button>
          <button 
             onClick={nextTrack}
             className="text-[#0ff] hover:text-[#f0f] hover:bg-[#0ff]/10 border border-transparent hover:border-[#f0f] p-2 transition-colors focus:outline-none"
             aria-label="Next track"
          >
            <SkipForward className="w-5 h-5 fill-current" />
          </button>
        </div>

        {/* Volume */}
        <div className="flex items-center gap-2 group/vol relative">
          <button 
            onClick={() => setIsMuted(!isMuted)} 
            className="text-[#0ff] hover:text-[#f0f] p-1 focus:outline-none"
          >
            {isMuted || volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
          
          <input 
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={isMuted ? 0 : volume}
            onChange={(e) => {
              setVolume(Number(e.target.value));
              if (Number(e.target.value) > 0) setIsMuted(false);
            }}
            className="w-16 h-2 bg-[#020202] border border-[#f0f]/30 appearance-none cursor-crosshair focus:outline-none opacity-50 hover:opacity-100 transition-opacity"
            style={{
              backgroundImage: `linear-gradient(to right, #f0f ${(isMuted ? 0 : volume) * 100}%, transparent 0)`
            }}
            title="Volume"
          />
        </div>
      </div>
    </div>
  );
}
