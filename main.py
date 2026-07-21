# main.py
# Gesture-Based Drag & Drop Toolbar Challenge (Microsoft Word Learning Game)
# BRIGHT & VIBRANT THEME EDITION

import pygame
import sys
import random
import os

from game_data import TOOLBAR_ITEMS
from sound_manager import SoundManager
from hand_tracker import HandTracker
from ui_components import (
    Button, IconCard, DropSlot, Particle,
    BRIGHT_BG, CARD_BG, TEXT_DARK, TEXT_BODY, TEXT_MUTED, ACCENT_BLUE, ACCENT_BLUE_LIGHT, ACCENT_SKY,
    SUCCESS_GREEN, SUCCESS_BG, DANGER_RED, DANGER_BG, WARNING_YELLOW, WHITE
)

class ToolbarGameApp:
    def __init__(self):
        pygame.init()
        pygame.display.set_caption("Gesture Drag & Drop Toolbar Challenge - Bright Edition")
        
        self.width = 1280
        self.height = 720
        self.screen = pygame.display.set_mode((self.width, self.height))
        self.clock = pygame.time.Clock()

        # System Components
        self.sounds = SoundManager()
        self.tracker = HandTracker(self.width, self.height)
        
        # State Management
        self.state = "MENU" # "MENU", "GAME", "RESULT", "STUDY"
        self.mode = "standar" # "latihan", "standar", "challenge"
        
        self.questions = []
        self.cards = []
        self.slots = []
        self.particles = []

        self.score = 0
        self.streak = 0
        self.correct_count = 0
        self.wrong_count = 0
        self.total_questions = 10
        self.max_time = 90
        self.timer = 90
        self.timer_event = pygame.USEREVENT + 1
        
        self.dragged_card = None
        self.pinch_was_active = False

        # Fonts
        self.font_title = pygame.font.SysFont("Outfit", 40, bold=True)
        self.font_subtitle = pygame.font.SysFont("Outfit", 20)
        self.font_stat = pygame.font.SysFont("Outfit", 22, bold=True)
        self.font_small = pygame.font.SysFont("Outfit", 16, bold=True)

        # Main Menu Buttons
        self.btn_latihan = Button(240, 480, 240, 55, "Mode Latihan", bg_color=SUCCESS_GREEN)
        self.btn_standar = Button(520, 480, 240, 55, "Mode Standar", bg_color=ACCENT_BLUE)
        self.btn_challenge = Button(800, 480, 240, 55, "Mode Challenge", bg_color=WARNING_YELLOW)
        
        self.btn_cam_toggle = Button(440, 560, 400, 45, "📷 Toggle Camera Gesture (MediaPipe)", bg_color=(2, 132, 199))
        self.btn_study = Button(440, 620, 400, 45, "📖 Kamus Toolbar MS Word", bg_color=(100, 116, 139))
        self.btn_home = Button(1110, 16, 130, 40, "🏠 Menu", bg_color=(100, 116, 139), font_size=16)

        # Result Buttons
        self.btn_restart = Button(440, 540, 190, 50, "🔄 Main Lagi", bg_color=ACCENT_BLUE)
        self.btn_result_menu = Button(650, 540, 190, 50, "🏠 Menu Utama", bg_color=(100, 116, 139))

    def start_game(self, mode):
        self.mode = mode
        self.score = 0
        self.streak = 0
        self.correct_count = 0
        self.wrong_count = 0
        self.dragged_card = None

        if mode == "latihan":
            self.total_questions = 5
            self.max_time = 0
        elif mode == "standar":
            self.total_questions = 10
            self.max_time = 90
        elif mode == "challenge":
            self.total_questions = 15
            self.max_time = 60

        self.timer = self.max_time
        if self.max_time > 0:
            pygame.time.set_timer(self.timer_event, 1000)

        # Select random toolbar questions
        shuffled = list(TOOLBAR_ITEMS)
        random.shuffle(shuffled)
        self.questions = shuffled[:self.total_questions]

        # Layout Cards (Left Column) & Slots (Right Column)
        self.cards = []
        self.slots = []

        card_list = list(self.questions)
        random.shuffle(card_list)
        
        slot_list = list(self.questions)
        random.shuffle(slot_list)

        # Position Cards in grid
        card_start_x = 40
        card_start_y = 110
        card_w = 160
        card_h = 75
        for i, item in enumerate(card_list):
            col = i % 3
            row = i // 3
            cx = card_start_x + col * (card_w + 12)
            cy = card_start_y + row * (card_h + 12)
            self.cards.append(IconCard(item, cx, cy, card_w, card_h))

        # Position Slots in column
        slot_start_x = 580
        slot_start_y = 110
        slot_h = 70
        for i, item in enumerate(slot_list):
            sy = slot_start_y + i * (slot_h + 10)
            self.slots.append(DropSlot(item, slot_start_x, sy, 650, slot_h))

        self.state = "GAME"

    def run(self):
        while True:
            # Get Cursor input (Webcam Gesture Hand Tracking or Fallback Mouse)
            cam_frame, gesture_cursor, is_pinching = self.tracker.update()
            mouse_pos = pygame.mouse.get_pos()

            if self.tracker.camera_active:
                cursor_pos = gesture_cursor
                input_click = is_pinching
            else:
                cursor_pos = mouse_pos
                input_click = pygame.mouse.get_pressed()[0]

            click_down = input_click and not self.pinch_was_active
            click_up = not input_click and self.pinch_was_active
            self.pinch_was_active = input_click

            for event in pygame.event.get():
                if event.type == pygame.QUIT:
                    self.tracker.stop_camera()
                    pygame.quit()
                    sys.exit()

                if event.type == self.timer_event and self.state == "GAME" and self.max_time > 0:
                    self.timer -= 1
                    if self.timer <= 10 and self.timer > 0:
                        self.sounds.play_tick()
                    if self.timer <= 0:
                        pygame.time.set_timer(self.timer_event, 0)
                        self.finish_game(False)

            self.screen.fill(BRIGHT_BG)

            if self.state == "MENU":
                self.draw_menu(cursor_pos, click_down)
            elif self.state == "GAME":
                self.draw_game(cursor_pos, click_down, click_up)
            elif self.state == "RESULT":
                self.draw_result(cursor_pos, click_down)
            elif self.state == "STUDY":
                self.draw_study(cursor_pos, click_down)

            # Camera PIP Window
            if cam_frame:
                self.screen.blit(cam_frame, (self.width - 260, self.height - 200))
                pygame.draw.rect(self.screen, ACCENT_BLUE, (self.width - 260, self.height - 200, 240, 180), 3)
                cam_label = self.font_small.render("📷 MediaPipe Hand Tracking", True, WHITE)
                self.screen.blit(cam_label, (self.width - 250, self.height - 195))

            # Virtual Hand Cursor
            cursor_color = SUCCESS_GREEN if is_pinching else ACCENT_BLUE_LIGHT
            pygame.draw.circle(self.screen, cursor_color, cursor_pos, 12 if is_pinching else 8)
            pygame.draw.circle(self.screen, WHITE, cursor_pos, 12 if is_pinching else 8, width=2)

            pygame.display.flip()
            self.clock.tick(60)

    def draw_menu(self, cursor_pos, click_down):
        # Header Title
        title_surf = self.font_title.render("Gesture Drag & Drop Toolbar Challenge", True, TEXT_DARK)
        self.screen.blit(title_surf, title_surf.get_rect(center=(self.width // 2, 110)))

        subtitle = self.font_subtitle.render("Media Pembelajaran Interaktif Microsoft Word - Kelas 10 TKJ", True, ACCENT_BLUE)
        self.screen.blit(subtitle, subtitle.get_rect(center=(self.width // 2, 160)))

        # Mode Selection Info Box
        info_rect = pygame.Rect(200, 210, 880, 230)
        pygame.draw.rect(self.screen, CARD_BG, info_rect, border_radius=20)
        pygame.draw.rect(self.screen, (203, 213, 225), info_rect, width=2, border_radius=20)

        desc1 = self.font_subtitle.render("🎮 Gunakan Kamera + Gesture Tangan (Pinch Jari) atau Mouse untuk Drag & Drop", True, TEXT_DARK)
        desc2 = self.font_small.render("1. Mode Latihan: 5 Soal, Tanpa Timer, Fitur Petunjuk", True, SUCCESS_GREEN)
        desc3 = self.font_small.render("2. Mode Standar: 10 Soal, Timer 90 Detik, Feedback Instan", True, ACCENT_BLUE)
        desc4 = self.font_small.render("3. Mode Challenge: 15 Soal, Timer Cepat 60 Detik", True, WARNING_YELLOW)

        self.screen.blit(desc1, (230, 240))
        self.screen.blit(desc2, (230, 290))
        self.screen.blit(desc3, (230, 325))
        self.screen.blit(desc4, (230, 360))

        # Buttons
        self.btn_latihan.draw(self.screen, cursor_pos)
        self.btn_standar.draw(self.screen, cursor_pos)
        self.btn_challenge.draw(self.screen, cursor_pos)
        self.btn_cam_toggle.draw(self.screen, cursor_pos)
        self.btn_study.draw(self.screen, cursor_pos)

        # Button Actions
        if self.btn_latihan.is_clicked(cursor_pos, click_down):
            self.sounds.play_click()
            self.start_game("latihan")
        elif self.btn_standar.is_clicked(cursor_pos, click_down):
            self.sounds.play_click()
            self.start_game("standar")
        elif self.btn_challenge.is_clicked(cursor_pos, click_down):
            self.sounds.play_click()
            self.start_game("challenge")
        elif self.btn_cam_toggle.is_clicked(cursor_pos, click_down):
            self.sounds.play_click()
            if not self.tracker.camera_active:
                self.tracker.start_camera()
            else:
                self.tracker.stop_camera()
        elif self.btn_study.is_clicked(cursor_pos, click_down):
            self.sounds.play_click()
            self.state = "STUDY"

    def draw_game(self, cursor_pos, click_down, click_up):
        # Navbar Header
        pygame.draw.rect(self.screen, CARD_BG, (0, 0, self.width, 70))
        pygame.draw.line(self.screen, (203, 213, 225), (0, 70), (self.width, 70), 2)

        score_text = self.font_stat.render(f"Skor: {self.score}", True, TEXT_DARK)
        streak_text = self.font_stat.render(f"Combo: {self.streak}x", True, WARNING_YELLOW)
        mode_text = self.font_small.render(f"Mode: {self.mode.upper()}", True, ACCENT_BLUE)

        self.screen.blit(score_text, (40, 22))
        self.screen.blit(streak_text, (200, 22))
        self.screen.blit(mode_text, (350, 25))

        # Timer Bar
        if self.max_time > 0:
            timer_lbl = self.font_stat.render(f"Waktu: {self.timer}s", True, TEXT_DARK)
            self.screen.blit(timer_lbl, (600, 22))
            
            bar_rect = pygame.Rect(730, 26, 300, 16)
            pygame.draw.rect(self.screen, (226, 232, 240), bar_rect, border_radius=8)
            fill_w = int((self.timer / self.max_time) * 300)
            fill_color = DANGER_RED if (self.timer / self.max_time) <= 0.25 else SUCCESS_GREEN
            if fill_w > 0:
                pygame.draw.rect(self.screen, fill_color, (730, 26, fill_w, 16), border_radius=8)

        self.btn_home.draw(self.screen, cursor_pos)
        if self.btn_home.is_clicked(cursor_pos, click_down):
            self.sounds.play_click()
            self.state = "MENU"
            return

        # Update and Draw Slots
        for slot in self.slots:
            slot.update()
            slot.draw(self.screen, cursor_pos)

        # Draw Cards
        for card in self.cards:
            if card != self.dragged_card:
                card.draw(self.screen, cursor_pos)

        # Dragging Logic
        if click_down and not self.dragged_card:
            for card in self.cards:
                if not card.is_matched and card.rect.collidepoint(cursor_pos):
                    self.dragged_card = card
                    card.is_dragging = True
                    self.sounds.play_pickup()
                    break

        if self.dragged_card:
            if not click_up:
                self.dragged_card.rect.center = cursor_pos
                self.dragged_card.draw(self.screen, cursor_pos)
            else:
                dropped_slot = None
                for slot in self.slots:
                    if not slot.is_correct and slot.rect.collidepoint(cursor_pos):
                        dropped_slot = slot
                        break

                if dropped_slot:
                    self.verify_match(self.dragged_card, dropped_slot)
                else:
                    self.dragged_card.rect.topleft = (self.dragged_card.orig_x, self.dragged_card.orig_y)

                self.dragged_card.is_dragging = False
                self.dragged_card = None

        # Particles
        for p in self.particles[:]:
            p.update()
            p.draw(self.screen)
            if p.alpha <= 0:
                self.particles.remove(p)

    def verify_match(self, card, slot):
        if card.id == slot.id:
            self.score += 10
            self.streak += 1
            self.correct_count += 1
            if self.streak > 1: self.score += 5

            card.is_matched = True
            slot.is_correct = True
            slot.matched_item = card.data
            self.sounds.play_success()

            for _ in range(25):
                self.particles.append(Particle(slot.rect.centerx, slot.rect.centery))

            if self.correct_count >= len(self.questions):
                self.finish_game(True)

        else:
            self.score = max(0, self.score - 5)
            self.streak = 0
            self.wrong_count += 1
            slot.is_incorrect = True
            slot.incorrect_timer = 30
            card.rect.topleft = (card.orig_x, card.orig_y)
            self.sounds.play_error()

    def finish_game(self, is_victory):
        if is_victory and self.max_time > 0:
            self.score += self.timer * 2
            self.sounds.play_victory()
        else:
            self.sounds.play_error()

        self.state = "RESULT"

    def draw_result(self, cursor_pos, click_down):
        modal_rect = pygame.Rect(340, 140, 600, 480)
        pygame.draw.rect(self.screen, CARD_BG, modal_rect, border_radius=24)
        pygame.draw.rect(self.screen, ACCENT_BLUE, modal_rect, width=3, border_radius=24)

        total = self.correct_count + self.wrong_count
        acc = int((self.correct_count / total) * 100) if total > 0 else 0

        title_str = "HEBAT! KAMU LULUS!" if self.correct_count >= len(self.questions) else "PERMAINAN SELESAI"
        t_surf = self.font_title.render(title_str, True, TEXT_DARK)
        self.screen.blit(t_surf, t_surf.get_rect(center=(self.width // 2, 200)))

        stars = "⭐⭐⭐" if acc >= 80 else ("⭐⭐" if acc >= 50 else "⭐")
        font_star = pygame.font.SysFont("Outfit", 36)
        star_surf = font_star.render(stars, True, WARNING_YELLOW)
        self.screen.blit(star_surf, star_surf.get_rect(center=(self.width // 2, 260)))

        s1 = self.font_subtitle.render(f"Total Skor: {self.score} Poin", True, SUCCESS_GREEN)
        s2 = self.font_subtitle.render(f"Akurasi Jawaban: {acc}%", True, TEXT_DARK)
        s3 = self.font_subtitle.render(f"Jawaban Benar: {self.correct_count} / {len(self.questions)}", True, TEXT_BODY)

        self.screen.blit(s1, s1.get_rect(center=(self.width // 2, 330)))
        self.screen.blit(s2, s2.get_rect(center=(self.width // 2, 370)))
        self.screen.blit(s3, s3.get_rect(center=(self.width // 2, 410)))

        self.btn_restart.draw(self.screen, cursor_pos)
        self.btn_result_menu.draw(self.screen, cursor_pos)

        if self.btn_restart.is_clicked(cursor_pos, click_down):
            self.sounds.play_click()
            self.start_game(self.mode)
        elif self.btn_result_menu.is_clicked(cursor_pos, click_down):
            self.sounds.play_click()
            self.state = "MENU"

    def draw_study(self, cursor_pos, click_down):
        title = self.font_title.render("📖 Kamus Toolbar Microsoft Word", True, TEXT_DARK)
        self.screen.blit(title, (60, 36))

        self.btn_home.draw(self.screen, cursor_pos)
        if self.btn_home.is_clicked(cursor_pos, click_down):
            self.sounds.play_click()
            self.state = "MENU"
            return

        y = 100
        for item in TOOLBAR_ITEMS[:8]:
            box = pygame.Rect(60, y, 1160, 62)
            pygame.draw.rect(self.screen, CARD_BG, box, border_radius=12)
            pygame.draw.rect(self.screen, (203, 213, 225), box, width=1, border_radius=12)

            name = self.font_stat.render(f"{item['symbol']} {item['name']}", True, ACCENT_BLUE)
            desc = self.font_subtitle.render(item['description'], True, TEXT_DARK)
            short = self.font_small.render(f"Shortcut: {item['shortcut']}", True, WARNING_YELLOW)

            self.screen.blit(name, (80, y + 16))
            self.screen.blit(desc, (260, y + 18))
            self.screen.blit(short, (1000, y + 20))
            y += 72

if __name__ == "__main__":
    app = ToolbarGameApp()
    app.run()
