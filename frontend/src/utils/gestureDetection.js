import { FilesetResolver, HandLandmarker } from "@mediapipe/tasks-vision";

let handLandmarker = undefined;

export const createHandLandmarker = async () => {
    const vision = await FilesetResolver.forVisionTasks(
        "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.0/wasm"
    );
    handLandmarker = await HandLandmarker.createFromOptions(vision, {
        baseOptions: {
            modelAssetPath: `https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task`,
            delegate: "GPU",
        },
        runningMode: "VIDEO",
        numHands: 1,
    });
    return handLandmarker;
};

export const detectGesture = (video) => {
    if (!handLandmarker) return null;

    const results = handLandmarker.detectForVideo(video, performance.now());

    if (results.landmarks && results.landmarks.length > 0) {
        const landmarks = results.landmarks[0];

        // Simple logic: Check if fingers are extended (Open Palm)
        // Tips: 4 (Thumb), 8 (Index), 12 (Middle), 16 (Ring), 20 (Pinky)
        // PIPs: 2, 6, 10, 14, 18

        // Check if finger tips are above PIP joints (y coordinate is smaller when higher)
        // Note: This is a simple heuristic and assumes hand is upright.

        const isThumbOpen = landmarks[4].x < landmarks[3].x; // Right hand assumption for thumb? Or just distance.
        // Better: Check distance from wrist (0)

        // Let's use a simpler "Open Palm" check:
        // All fingers extended.

        const isIndexOpen = landmarks[8].y < landmarks[6].y;
        const isMiddleOpen = landmarks[12].y < landmarks[10].y;
        const isRingOpen = landmarks[16].y < landmarks[14].y;
        const isPinkyOpen = landmarks[20].y < landmarks[18].y;

        if (isIndexOpen && isMiddleOpen && isRingOpen && isPinkyOpen) {
            return "Open_Palm";
        }
    }
    return null;
};
