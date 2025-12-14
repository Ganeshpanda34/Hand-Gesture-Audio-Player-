import React, { useEffect, useRef } from 'react';

const AudioPlayer = ({ audioUrl, onEnded }) => {
    const audioRef = useRef(null);

    useEffect(() => {
        if (audioUrl && audioRef.current) {
            audioRef.current.src = audioUrl;
            audioRef.current.play().catch(e => console.error("Audio play failed:", e));
        }
    }, [audioUrl]);

    return (
        <audio
            ref={audioRef}
            onEnded={onEnded}
            className="hidden"
        />
    );
};

export default AudioPlayer;
