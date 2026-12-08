import React, { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';

const AudioPlayer = forwardRef(({ isVisible = true }, ref) => {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useImperativeHandle(ref, () => ({
    play: async () => {
      if (!audioRef.current) return;

      try {
        await audioRef.current.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    },
  }));

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;

    const syncPlaying = () => setIsPlaying(!audio.paused);
    audio.addEventListener('play', syncPlaying);
    audio.addEventListener('pause', syncPlaying);

    return () => {
      audio.removeEventListener('play', syncPlaying);
      audio.removeEventListener('pause', syncPlaying);
    };
  }, []);

  const toggleAudio = async () => {
    if (!audioRef.current) return;

    if (!audioRef.current.paused) {
      audioRef.current.pause();
      return;
    }

    try {
      await audioRef.current.play();
    } catch {
      setIsPlaying(false);
    }
  };

  if (!isVisible) return null;

  return (
    <div className="audio-player">
      <audio ref={audioRef} loop>
        <source
          src="/assets/audio/reanjob.mp3"
          type="audio/mpeg"
        />
      </audio>
      <button
        className={`audio-toggle ${isPlaying ? 'playing' : ''}`}
        onClick={toggleAudio}
        type="button"
        aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
        title={isPlaying ? 'Pause music' : 'Play music'}
      >
        {isPlaying ? (
          <>
            <i className="bi bi-pause-fill"></i>
          </>
        ) : (
          <>
            <i className="bi bi-play-fill"></i>
          </>
        )}
      </button>
    </div>
  );
});

AudioPlayer.displayName = 'AudioPlayer';

export default AudioPlayer;