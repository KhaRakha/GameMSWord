# hand_tracker.py
import pygame
import math
import numpy as np

# Safe import for OpenCV and MediaPipe (in case OS Application Control blocks native C DLLs)
CV2_AVAILABLE = False
try:
    import cv2
    import mediapipe as mp
    CV2_AVAILABLE = True
except Exception as e:
    print("OpenCV/MediaPipe native DLL loading disabled or blocked by OS:", e)
    cv2 = None
    mp = None

class HandTracker:
    def __init__(self, screen_width=1280, screen_height=720):
        self.screen_width = screen_width
        self.screen_height = screen_height

        self.cap = None
        self.camera_active = False

        if CV2_AVAILABLE and mp:
            self.mp_hands = mp.solutions.hands
            self.mp_draw = mp.solutions.drawing_utils
        else:
            self.mp_hands = None
            self.mp_draw = None

        self.hands = None

        self.cursor_x = screen_width // 2
        self.cursor_y = screen_height // 2
        self.is_pinching = False
        self.pinch_threshold = 45 # Distance in pixels for pinch gesture

        # Smooth cursor interpolation
        self.smooth_factor = 0.4

    def start_camera(self):
        if not CV2_AVAILABLE or not cv2 or not self.mp_hands:
            print("Webcam tracking unavailable due to OS Application Control DLL restriction.")
            self.camera_active = False
            return False

        try:
            self.cap = cv2.VideoCapture(0)
            if not self.cap.isOpened():
                print("Webcam OpenCV could not be opened.")
                self.camera_active = False
                return False

            self.hands = self.mp_hands.Hands(
                max_num_hands=1,
                min_detection_confidence=0.6,
                min_tracking_confidence=0.6
            )
            self.camera_active = True
            print("MediaPipe Camera tracking started successfully!")
            return True
        except Exception as e:
            print("Error initializing camera/MediaPipe:", e)
            self.camera_active = False
            return False

    def stop_camera(self):
        if self.cap:
            try:
                self.cap.release()
            except Exception:
                pass
            self.cap = None
        if self.hands:
            try:
                self.hands.close()
            except Exception:
                pass
            self.hands = None
        self.camera_active = False

    def update(self):
        if not self.camera_active or not self.cap or not CV2_AVAILABLE:
            return None, (self.cursor_x, self.cursor_y), self.is_pinching

        try:
            success, frame = self.cap.read()
            if not success:
                return None, (self.cursor_x, self.cursor_y), self.is_pinching

            # Flip horizontally for selfie mirror effect
            frame = cv2.flip(frame, 1)
            h, w, _ = frame.shape

            # Convert BGR to RGB for MediaPipe
            rgb_frame = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
            results = self.hands.process(rgb_frame)

            if results.multi_hand_landmarks:
                landmarks = results.multi_hand_landmarks[0]
                self.mp_draw.draw_landmarks(rgb_frame, landmarks, self.mp_hands.HAND_CONNECTIONS)

                # Landmark 8: Index Fingertip, Landmark 4: Thumb Fingertip
                index_tip = landmarks.landmark[8]
                thumb_tip = landmarks.landmark[4]

                # Convert normalized coords (0.0 to 1.0) to Screen Dimensions
                target_x = int(index_tip.x * self.screen_width)
                target_y = int(index_tip.y * self.screen_height)

                # Smooth cursor movement
                self.cursor_x = int(self.cursor_x + (target_x - self.cursor_x) * self.smooth_factor)
                self.cursor_y = int(self.cursor_y + (target_y - self.cursor_y) * self.smooth_factor)

                # Calculate Pinch Distance in camera coordinates
                ix_cam, iy_cam = int(index_tip.x * w), int(index_tip.y * h)
                tx_cam, ty_cam = int(thumb_tip.x * w), int(thumb_tip.y * h)
                dist = math.hypot(ix_cam - tx_cam, iy_cam - ty_cam)

                # Pinch status
                self.is_pinching = (dist < self.pinch_threshold)

                # Draw visual feedback on frame
                color = (0, 255, 0) if self.is_pinching else (255, 0, 0)
                cv2.circle(rgb_frame, (ix_cam, iy_cam), 8, color, -1)
                cv2.circle(rgb_frame, (tx_cam, ty_cam), 8, color, -1)
                cv2.line(rgb_frame, (ix_cam, iy_cam), (tx_cam, ty_cam), color, 2)

            # Convert RGB OpenCV frame to Pygame Surface for PIP window
            rgb_frame_resized = cv2.resize(rgb_frame, (240, 180))
            frame_surface = pygame.surfarray.make_surface(np.rot90(rgb_frame_resized))

            return frame_surface, (self.cursor_x, self.cursor_y), self.is_pinching
        except Exception as e:
            print("Tracking error:", e)
            return None, (self.cursor_x, self.cursor_y), self.is_pinching
