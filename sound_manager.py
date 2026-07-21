# sound_manager.py
import pygame
import numpy as np

class SoundManager:
    def __init__(self):
        self.enabled = True
        try:
            pygame.mixer.init(frequency=44100, size=-16, channels=1, buffer=512)
        except Exception as e:
            print("Audio mixer initialization warning:", e)

    def _generate_tone(self, frequency, duration, wave_type='sine'):
        sample_rate = 44100
        n_samples = int(sample_rate * duration)
        t = np.linspace(0, duration, n_samples, False)
        
        if wave_type == 'sine':
            samples = np.sin(2 * np.pi * frequency * t)
        elif wave_type == 'square':
            samples = np.sign(np.sin(2 * np.pi * frequency * t))
        elif wave_type == 'sawtooth':
            samples = 2 * (t * frequency - np.floor(0.5 + t * frequency))
        else:
            samples = np.sin(2 * np.pi * frequency * t)

        # Apply simple fade out envelope
        envelope = np.linspace(1.0, 0.0, n_samples)
        audio = (samples * envelope * 32767).astype(np.int16)
        
        try:
            return pygame.sndarray.make_sound(audio)
        except Exception:
            return None

    def play_click(self):
        if not self.enabled: return
        sound = self._generate_tone(600, 0.04, 'sine')
        if sound: sound.play()

    def play_pickup(self):
        if not self.enabled: return
        sound = self._generate_tone(450, 0.07, 'sine')
        if sound: sound.play()

    def play_success(self):
        if not self.enabled: return
        # Quick ascending arpeggio
        freqs = [523, 659, 784, 1046]
        for i, f in enumerate(freqs):
            s = self._generate_tone(f, 0.1, 'sine')
            if s: s.play()

    def play_error(self):
        if not self.enabled: return
        sound = self._generate_tone(150, 0.25, 'sawtooth')
        if sound: sound.play()

    def play_tick(self):
        if not self.enabled: return
        sound = self._generate_tone(800, 0.03, 'sine')
        if sound: sound.play()

    def play_victory(self):
        if not self.enabled: return
        notes = [523, 659, 784, 1046, 1318]
        for f in notes:
            s = self._generate_tone(f, 0.2, 'sine')
            if s: s.play()
