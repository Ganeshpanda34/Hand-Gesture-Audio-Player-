import React, { useRef, useEffect, useState } from 'react';
import Webcam from 'react-webcam';
import { createHandLandmarker, detectGesture } from '../utils/gestureDetection';

const CameraView = ({ onGestureDetected }) => {
    const webcamRef = useRef(null);
    const [isModelLoaded, setIsModelLoaded] = useState(false);
    const lastGestureTime = useRef(0);
    const COOLDOWN_MS = 3000; // 3 seconds cooldown between triggers

    useEffect(() => {
        const loadModel = async () => {
            await createHandLandmarker();
            setIsModelLoaded(true);
        };
        loadModel();
    }, []);

    useEffect(() => {
        let animationFrameId;

        const loop = () => {
            if (
                isModelLoaded &&
                webcamRef.current &&
                webcamRef.current.video &&
                webcamRef.current.video.readyState === 4
            ) {
                const video = webcamRef.current.video;
                const gesture = detectGesture(video);

                if (gesture === "Open_Palm") {
                    const now = Date.now();
                    if (now - lastGestureTime.current > COOLDOWN_MS) {
                        console.log("Gesture Detected:", gesture);
                        onGestureDetected();
                        lastGestureTime.current = now;
                    }
                }
            }
            animationFrameId = requestAnimationFrame(loop);
        };

        loop();

        return () => cancelAnimationFrame(animationFrameId);
    }, [isModelLoaded, onGestureDetected]);

    return (
        <div className="relative w-full max-w-md mx-auto overflow-hidden rounded-2xl shadow-2xl border-4 border-blue-500/30">
            {!isModelLoaded && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/80 z-10">
                    <p className="text-blue-400 animate-pulse font-semibold">Loading AI Model...</p>
                </div>
            )}
            <Webcam
                ref={webcamRef}
                audio={false}
                className="w-full h-full object-cover transform scale-x-[-1]" // Mirror effect
                screenshotFormat="image/jpeg"
            />
            <div className="absolute bottom-4 left-0 right-0 text-center">
                <span className="bg-black/50 text-white px-3 py-1 rounded-full text-sm backdrop-blur-sm">
                    Show "Open Palm" to play sound
                </span>
            </div>
        </div>
    );
};

export default CameraView;
