// Optional Hand Tracking System powered by MediaPipe Hands
class HandTracker {
    constructor() {
        this.videoElement = null;
        this.canvasElement = null;
        this.canvasCtx = null;
        this.hands = null;
        this.camera = null;
        this.isRunning = false;
        this.isPinching = false;
        this.draggedElement = null;
        this.virtualCursor = null;

        // Callback hooks
        this.onGestureMove = null;
        this.onGesturePinchStart = null;
        this.onGesturePinchEnd = null;
    }

    async init(videoEl, canvasEl, cursorEl) {
        this.videoElement = videoEl;
        this.canvasElement = canvasEl;
        this.canvasCtx = canvasEl.getContext('2d');
        this.virtualCursor = cursorEl;

        if (typeof window.Hands === 'undefined') {
            console.warn('MediaPipe Hands script not loaded');
            return false;
        }

        try {
            this.hands = new window.Hands({
                locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`
            });

            this.hands.setOptions({
                maxNumHands: 1,
                modelComplexity: 1,
                minDetectionConfidence: 0.6,
                minTrackingConfidence: 0.6
            });

            this.hands.onResults((results) => this.onResults(results));

            this.camera = new window.Camera(this.videoElement, {
                onFrame: async () => {
                    if (this.isRunning) {
                        await this.hands.send({ image: this.videoElement });
                    }
                },
                width: 320,
                height: 240
            });

            return true;
        } catch (err) {
            console.error('Failed to initialize HandTracker:', err);
            return false;
        }
    }

    async start() {
        if (this.camera) {
            this.isRunning = true;
            await this.camera.start();
            if (this.virtualCursor) this.virtualCursor.style.display = 'block';
        }
    }

    stop() {
        this.isRunning = false;
        if (this.camera) {
            this.camera.stop();
        }
        if (this.virtualCursor) this.virtualCursor.style.display = 'none';
        if (this.canvasCtx) {
            this.canvasCtx.clearRect(0, 0, this.canvasElement.width, this.canvasElement.height);
        }
    }

    onResults(results) {
        if (!this.isRunning) return;

        this.canvasCtx.save();
        this.canvasCtx.clearRect(0, 0, this.canvasElement.width, this.canvasElement.height);
        this.canvasCtx.drawImage(results.image, 0, 0, this.canvasElement.width, this.canvasElement.height);

        if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
            const landmarks = results.multiHandLandmarks[0];

            // Draw hand skeleton
            if (window.drawConnectors && window.drawLandmarks) {
                window.drawConnectors(this.canvasCtx, landmarks, window.HAND_CONNECTIONS, { color: '#00FF00', lineWidth: 2 });
                window.drawLandmarks(this.canvasCtx, landmarks, { color: '#FF0000', lineWidth: 1, radius: 3 });
            }

            // Index tip (landmark 8) and Thumb tip (landmark 4)
            const indexTip = landmarks[8];
            const thumbTip = landmarks[4];

            // Map coordinates to viewport (mirror X for webcam selfie view)
            const screenX = (1 - indexTip.x) * window.innerWidth;
            const screenY = indexTip.y * window.innerHeight;

            // Move Virtual Cursor
            if (this.virtualCursor) {
                this.virtualCursor.style.left = `${screenX}px`;
                this.virtualCursor.style.top = `${screenY}px`;
            }

            // Calculate distance between Index Tip and Thumb Tip
            const distance = Math.hypot(
                (indexTip.x - thumbTip.x) * window.innerWidth,
                (indexTip.y - thumbTip.y) * window.innerHeight
            );

            // Pinch Threshold ~ 45 pixels
            const PINCH_THRESHOLD = 45;
            const nowPinching = distance < PINCH_THRESHOLD;

            if (this.virtualCursor) {
                if (nowPinching) {
                    this.virtualCursor.classList.add('pinching');
                } else {
                    this.virtualCursor.classList.remove('pinching');
                }
            }

            if (nowPinching && !this.isPinching) {
                this.isPinching = true;
                if (this.onGesturePinchStart) this.onGesturePinchStart(screenX, screenY);
            } else if (!nowPinching && this.isPinching) {
                this.isPinching = false;
                if (this.onGesturePinchEnd) this.onGesturePinchEnd(screenX, screenY);
            }

            if (this.isPinching && this.onGestureMove) {
                this.onGestureMove(screenX, screenY);
            }
        }
        this.canvasCtx.restore();
    }
}

const handTracker = new HandTracker();
