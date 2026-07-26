# ui_components.py
# Bright & Vibrant UI Components for Pygame

import pygame
import random
import math

# Bright Theme Color Definitions
WHITE = (255, 255, 255)
BLACK = (0, 0, 0)
BRIGHT_BG = (240, 244, 249)
CARD_BG = (255, 255, 255)
CARD_HOVER = (248, 250, 252)
CARD_BORDER = (203, 213, 225)

TEXT_DARK = (15, 23, 42)
TEXT_BODY = (51, 65, 85)
TEXT_MUTED = (100, 116, 139)

ACCENT_BLUE = (0, 120, 212)
ACCENT_BLUE_LIGHT = (2, 132, 199)
ACCENT_SKY = (224, 242, 254)

SUCCESS_GREEN = (16, 185, 129)
SUCCESS_BG = (209, 250, 229)
DANGER_RED = (239, 68, 68)
DANGER_BG = (254, 226, 226)
WARNING_YELLOW = (245, 158, 11)

class Button:
    def __init__(self, x, y, width, height, text, bg_color=ACCENT_BLUE, text_color=WHITE, font_size=20):
        self.rect = pygame.Rect(x, y, width, height)
        self.text = text
        self.bg_color = bg_color
        self.text_color = text_color
        self.font = pygame.font.SysFont("Outfit", font_size, bold=True)
        self.is_hovered = False

    def draw(self, surface, cursor_pos):
        self.is_hovered = self.rect.collidepoint(cursor_pos)
        color = ACCENT_BLUE_LIGHT if self.is_hovered else self.bg_color
        
        # Shadow
        shadow_rect = pygame.Rect(self.rect.x, self.rect.y + 4, self.rect.width, self.rect.height)
        pygame.draw.rect(surface, (200, 210, 225), shadow_rect, border_radius=14)

        # Main Button
        pygame.draw.rect(surface, color, self.rect, border_radius=14)
        pygame.draw.rect(surface, (255, 255, 255, 100), self.rect, width=2, border_radius=14)

        # Draw Text
        text_surf = self.font.render(self.text, True, self.text_color)
        text_rect = text_surf.get_rect(center=self.rect.center)
        surface.blit(text_surf, text_rect)

    def is_clicked(self, cursor_pos, is_click_event):
        return self.rect.collidepoint(cursor_pos) and is_click_event

class IconCard:
    def __init__(self, item_data, x, y, width=130, height=80):
        self.data = item_data
        self.id = item_data["id"]
        self.name = item_data["name"]
        self.symbol = item_data["symbol"]
        self.color = item_data["color"]
        
        self.orig_x = x
        self.orig_y = y
        self.rect = pygame.Rect(x, y, width, height)
        
        self.is_dragging = False
        self.is_matched = False
        
        self.font_title = pygame.font.SysFont("Outfit", 16, bold=True)
        self.font_sym = pygame.font.SysFont("Outfit", 24, bold=True)

    def draw(self, surface, cursor_pos):
        if self.is_matched:
            # Matched Style
            pygame.draw.rect(surface, SUCCESS_BG, self.rect, border_radius=12)
            pygame.draw.rect(surface, SUCCESS_GREEN, self.rect, width=2, border_radius=12)
            return

        # Background
        color = CARD_HOVER if self.rect.collidepoint(cursor_pos) or self.is_dragging else CARD_BG
        border_col = ACCENT_BLUE_LIGHT if self.rect.collidepoint(cursor_pos) else CARD_BORDER

        # Drop shadow
        shadow_rect = pygame.Rect(self.rect.x, self.rect.y + 3, self.rect.width, self.rect.height)
        pygame.draw.rect(surface, (220, 228, 238), shadow_rect, border_radius=12)

        pygame.draw.rect(surface, color, self.rect, border_radius=12)
        pygame.draw.rect(surface, border_col, self.rect, width=2, border_radius=12)

        # Symbol box
        sym_rect = pygame.Rect(self.rect.x + 10, self.rect.y + 12, 42, 42)
        pygame.draw.rect(surface, self.color, sym_rect, border_radius=8)
        sym_surf = self.font_sym.render(self.symbol, True, WHITE)
        sym_r = sym_surf.get_rect(center=sym_rect.center)
        surface.blit(sym_surf, sym_r)
        if self.id == "strikethrough":
            pygame.draw.line(surface, WHITE, (sym_r.left - 2, sym_r.centery), (sym_r.right + 2, sym_r.centery), 3)

        # Name Text
        name_surf = self.font_title.render(self.name, True, TEXT_DARK)
        surface.blit(name_surf, (self.rect.x + 60, self.rect.y + 24))

class DropSlot:
    def __init__(self, item_data, x, y, width=540, height=75):
        self.data = item_data
        self.id = item_data["id"]
        self.description = item_data["description"]
        
        self.rect = pygame.Rect(x, y, width, height)
        self.is_correct = False
        self.is_incorrect = False
        self.incorrect_timer = 0
        self.matched_item = None

        self.font_desc = pygame.font.SysFont("Outfit", 15, bold=True)
        self.font_badge = pygame.font.SysFont("Outfit", 14, bold=True)

    def update(self):
        if self.incorrect_timer > 0:
            self.incorrect_timer -= 1
            if self.incorrect_timer == 0:
                self.is_incorrect = False

    def draw(self, surface, cursor_pos):
        if self.is_correct:
            bg_color = SUCCESS_BG
            border_color = SUCCESS_GREEN
        elif self.is_incorrect:
            bg_color = DANGER_BG
            border_color = DANGER_RED
        elif self.rect.collidepoint(cursor_pos):
            bg_color = ACCENT_SKY
            border_color = ACCENT_BLUE_LIGHT
        else:
            bg_color = CARD_BG
            border_color = CARD_BORDER

        # Drop shadow
        shadow_rect = pygame.Rect(self.rect.x, self.rect.y + 3, self.rect.width, self.rect.height)
        pygame.draw.rect(surface, (220, 228, 238), shadow_rect, border_radius=12)

        pygame.draw.rect(surface, bg_color, self.rect, border_radius=12)
        pygame.draw.rect(surface, border_color, self.rect, width=2, border_radius=12)

        # Target Slot Box
        box_rect = pygame.Rect(self.rect.x + 12, self.rect.y + 12, 50, 50)
        if self.is_correct and self.matched_item:
            pygame.draw.rect(surface, self.matched_item["color"], box_rect, border_radius=8)
            f = pygame.font.SysFont("Outfit", 24, bold=True)
            s = f.render(self.matched_item["symbol"], True, WHITE)
            sr = s.get_rect(center=box_rect.center)
            surface.blit(s, sr)
            if self.matched_item.get("id") == "strikethrough":
                pygame.draw.line(surface, WHITE, (sr.left - 2, sr.centery), (sr.right + 2, sr.centery), 3)
        else:
            pygame.draw.rect(surface, (241, 245, 249), box_rect, border_radius=8)
            pygame.draw.rect(surface, (203, 213, 225), box_rect, width=2, border_radius=8)
            f = pygame.font.SysFont("Outfit", 22, bold=True)
            s = f.render("?", True, TEXT_MUTED)
            sr = s.get_rect(center=box_rect.center)
            surface.blit(s, sr)

        # Description text wrapped
        words = self.description.split(" ")
        lines = []
        curr_line = ""
        for w in words:
            test_line = curr_line + " " + w if curr_line else w
            if self.font_desc.size(test_line)[0] < (self.rect.width - 150):
                curr_line = test_line
            else:
                lines.append(curr_line)
                curr_line = w
        if curr_line:
            lines.append(curr_line)

        line_y = self.rect.y + (18 if len(lines) > 1 else 26)
        for line in lines:
            line_surf = self.font_desc.render(line, True, TEXT_DARK)
            surface.blit(line_surf, (self.rect.x + 75, line_y))
            line_y += 20

        # Badge Correct
        if self.is_correct:
            badge_rect = pygame.Rect(self.rect.right - 85, self.rect.y + 24, 70, 26)
            pygame.draw.rect(surface, SUCCESS_GREEN, badge_rect, border_radius=6)
            b_surf = self.font_badge.render("Benar!", True, WHITE)
            b_r = b_surf.get_rect(center=badge_rect.center)
            surface.blit(b_surf, b_r)

class Particle:
    def __init__(self, x, y):
        self.x = x
        self.y = y
        self.vx = random.uniform(-6, 6)
        self.vy = random.uniform(-8, -2)
        self.size = random.uniform(4, 9)
        self.color = random.choice([SUCCESS_GREEN, ACCENT_BLUE, WARNING_YELLOW, (236, 72, 153)])
        self.alpha = 255
        self.decay = random.uniform(4, 9)

    def update(self):
        self.x += self.vx
        self.y += self.vy
        self.vy += 0.3
        self.alpha = max(0, self.alpha - self.decay)

    def draw(self, surface):
        if self.alpha > 0:
            s = pygame.Surface((int(self.size * 2), int(self.size * 2)), pygame.SRCALPHA)
            pygame.draw.circle(s, (*self.color, int(self.alpha)), (int(self.size), int(self.size)), int(self.size))
            surface.blit(s, (int(self.x - self.size), int(self.y - self.size)))
