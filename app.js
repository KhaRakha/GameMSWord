// Game Logic & State Management
class ToolbarGame {
    constructor() {
        this.mode = 'normal'; // 'pemula', 'normal', 'tantangan'
        this.questions = [];
        this.currentMatches = 0;
        this.totalQuestions = 10;
        this.score = 0;
        this.streak = 0;
        this.timer = 0;
        this.timerInterval = null;
        this.maxTime = 60;
        this.hintsRemaining = 3;
        this.correctCount = 0;
        this.wrongCount = 0;
        this.gestureActive = false;

        // Active dragged item tracker
        this.draggedItemId = null;
        this.draggedElement = null;

        // Init DOM elements
        this.initElements();
        this.bindEvents();
        this.loadHighScores();
    }

    initElements() {
        // Screens
        this.startScreen = document.getElementById('start-screen');
        this.gameScreen = document.getElementById('game-screen');

        // Nav / UI Headers
        this.scoreDisplay = document.getElementById('score-display');
        this.streakDisplay = document.getElementById('streak-display');
        this.timerText = document.getElementById('timer-text');
        this.timerFill = document.getElementById('timer-fill');
        this.modeBadge = document.getElementById('mode-badge');
        this.hintBtn = document.getElementById('btn-hint');

        // Containers
        this.draggablesContainer = document.getElementById('draggables-container');
        this.targetsContainer = document.getElementById('targets-container');

        // Modals
        this.resultModal = document.getElementById('result-modal');
        this.studyGuideModal = document.getElementById('study-guide-modal');
        this.camPreview = document.getElementById('cam-preview');
        this.virtualCursor = document.getElementById('virtual-cursor');

        // Audio toggle
        this.soundToggleBtn = document.getElementById('btn-toggle-sound');
        this.camToggleBtn = document.getElementById('btn-toggle-cam');
    }

    bindEvents() {
        // Mode Selection Buttons
        document.querySelectorAll('.mode-card').forEach(card => {
            card.addEventListener('click', (e) => {
                const mode = card.getAttribute('data-mode');
                sounds.playClick();
                this.startGame(mode);
            });
        });

        // Navigation Buttons
        document.getElementById('btn-home').addEventListener('click', () => {
            sounds.playClick();
            this.showStartScreen();
        });

        document.getElementById('btn-study-guide').addEventListener('click', () => {
            sounds.playClick();
            this.openStudyGuide();
        });

        document.getElementById('btn-close-study').addEventListener('click', () => {
            sounds.playClick();
            this.closeStudyGuide();
        });

        document.getElementById('btn-restart').addEventListener('click', () => {
            sounds.playClick();
            this.closeResultModal();
            this.startGame(this.mode);
        });

        document.getElementById('btn-modal-menu').addEventListener('click', () => {
            sounds.playClick();
            this.closeResultModal();
            this.showStartScreen();
        });

        this.hintBtn.addEventListener('click', () => {
            this.useHint();
        });

        // Sound Toggle
        this.soundToggleBtn.addEventListener('click', () => {
            sounds.enabled = !sounds.enabled;
            this.soundToggleBtn.classList.toggle('active', sounds.enabled);
            this.soundToggleBtn.setAttribute('title', sounds.enabled ? 'Suara: Aktif' : 'Suara: Mute');
            this.soundToggleBtn.innerHTML = sounds.enabled 
                ? `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>`
                : `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73 4.27 3zM12 4L9.91 6.09 12 8.18V4z"/></svg>`;
        });

        // Camera Hand Gesture Toggle
        this.camToggleBtn.addEventListener('click', async () => {
            sounds.playClick();
            if (!this.gestureActive) {
                const videoEl = document.getElementById('cam-video');
                const canvasEl = document.getElementById('cam-canvas');
                const success = await handTracker.init(videoEl, canvasEl, this.virtualCursor);
                if (success) {
                    await handTracker.start();
                    this.gestureActive = true;
                    this.camPreview.classList.add('active');
                    this.camToggleBtn.classList.add('btn-primary');
                    this.setupGestureHooks();
                } else {
                    alert('Kamera tidak didukung atau akses ditolak.');
                }
            } else {
                handTracker.stop();
                this.gestureActive = false;
                this.camPreview.classList.remove('active');
                this.camToggleBtn.classList.remove('btn-primary');
            }
        });
    }

    setupGestureHooks() {
        handTracker.onGesturePinchStart = (x, y) => {
            const el = document.elementFromPoint(x, y);
            const card = el ? el.closest('.icon-card') : null;
            if (card && !card.classList.contains('matched')) {
                this.draggedElement = card;
                this.draggedItemId = card.getAttribute('data-id');
                card.classList.add('dragging');
                sounds.playPickup();
            }
        };

        handTracker.onGesturePinchEnd = (x, y) => {
            if (this.draggedElement) {
                const el = document.elementFromPoint(x, y);
                const slot = el ? el.closest('.drop-slot') : null;
                if (slot) {
                    const targetId = slot.getAttribute('data-id');
                    this.verifyMatch(this.draggedItemId, targetId, slot);
                }
                this.draggedElement.classList.remove('dragging');
                this.draggedElement = null;
                this.draggedItemId = null;
            }
        };
    }

    showStartScreen() {
        this.stopTimer();
        this.gameScreen.classList.remove('active');
        this.startScreen.classList.add('active');
    }

    startGame(mode) {
        this.mode = mode;
        this.score = 0;
        this.streak = 0;
        this.correctCount = 0;
        this.wrongCount = 0;
        this.currentMatches = 0;
        this.hintsRemaining = mode === 'pemula' ? 3 : 0;

        // Configure options based on PRD Section 5.2
        if (mode === 'pemula') {
            this.totalQuestions = 5;
            this.maxTime = 0; // Unlimited
            this.modeBadge.textContent = 'Mode: Pemula (5 Soal)';
            this.hintBtn.style.display = 'inline-flex';
        } else if (mode === 'normal') {
            this.totalQuestions = 10;
            this.maxTime = 90; // 90 Seconds
            this.modeBadge.textContent = 'Mode: Normal (10 Soal)';
            this.hintBtn.style.display = 'none';
        } else if (mode === 'tantangan') {
            this.totalQuestions = 15;
            this.maxTime = 60; // 60 Seconds Fast Timer
            this.modeBadge.textContent = 'Mode: Tantangan (15 Soal)';
            this.hintBtn.style.display = 'none';
        }

        // Shuffle & select database items
        const shuffled = [...TOOLBAR_DATABASE].sort(() => Math.random() - 0.5);
        this.questions = shuffled.slice(0, this.totalQuestions);

        this.updateScoreUI();
        this.renderGameboard();

        this.startScreen.classList.remove('active');
        this.gameScreen.classList.add('active');

        if (this.maxTime > 0) {
            this.startTimer();
        } else {
            this.timerText.textContent = 'Tanpa Waktu';
            this.timerFill.style.width = '100%';
        }
    }

    renderGameboard() {
        this.draggablesContainer.innerHTML = '';
        this.targetsContainer.innerHTML = '';

        // Shuffle items for toolbar column
        const draggablesList = [...this.questions].sort(() => Math.random() - 0.5);
        // Shuffle items for description target column
        const targetsList = [...this.questions].sort(() => Math.random() - 0.5);

        // Render Toolbar Draggable Cards
        draggablesList.forEach(item => {
            const card = document.createElement('div');
            card.className = 'icon-card';
            card.setAttribute('draggable', 'true');
            card.setAttribute('data-id', item.id);

            card.innerHTML = `
                <div class="icon-box">${item.svg}</div>
                <div class="icon-name">${item.name}</div>
            `;

            // HTML5 Drag Events
            card.addEventListener('dragstart', (e) => {
                this.draggedItemId = item.id;
                this.draggedElement = card;
                card.classList.add('dragging');
                sounds.playPickup();
                e.dataTransfer.setData('text/plain', item.id);
            });

            card.addEventListener('dragend', () => {
                card.classList.remove('dragging');
            });

            // Touch events for mobile/tablet devices
            this.enableTouchDrag(card, item.id);

            this.draggablesContainer.appendChild(card);
        });

        // Render Target Slots
        targetsList.forEach(item => {
            const slot = document.createElement('div');
            slot.className = 'drop-slot';
            slot.setAttribute('data-id', item.id);

            slot.innerHTML = `
                <div class="slot-icon-target">?</div>
                <div class="slot-desc">${item.description}</div>
                <span class="slot-badge">Benar!</span>
            `;

            // Drop slot listeners
            slot.addEventListener('dragover', (e) => {
                e.preventDefault();
                slot.classList.add('drag-over');
            });

            slot.addEventListener('dragleave', () => {
                slot.classList.remove('drag-over');
            });

            slot.addEventListener('drop', (e) => {
                e.preventDefault();
                slot.classList.remove('drag-over');
                const droppedId = e.dataTransfer.getData('text/plain') || this.draggedItemId;
                this.verifyMatch(droppedId, item.id, slot);
            });

            this.targetsContainer.appendChild(slot);
        });
    }

    enableTouchDrag(card, itemId) {
        let clone = null;
        let startX, startY;

        card.addEventListener('touchstart', (e) => {
            const touch = e.touches[0];
            startX = touch.clientX;
            startY = touch.clientY;
            this.draggedItemId = itemId;
            this.draggedElement = card;

            clone = card.cloneNode(true);
            clone.style.position = 'fixed';
            clone.style.zIndex = '1000';
            clone.style.opacity = '0.8';
            clone.style.pointerEvents = 'none';
            clone.style.left = `${touch.clientX - 40}px`;
            clone.style.top = `${touch.clientY - 40}px`;
            document.body.appendChild(clone);
            sounds.playPickup();
        });

        card.addEventListener('touchmove', (e) => {
            if (!clone) return;
            const touch = e.touches[0];
            clone.style.left = `${touch.clientX - 40}px`;
            clone.style.top = `${touch.clientY - 40}px`;
        });

        card.addEventListener('touchend', (e) => {
            if (clone) clone.remove();
            const touch = e.changedTouches[0];
            const dropEl = document.elementFromPoint(touch.clientX, touch.clientY);
            const slot = dropEl ? dropEl.closest('.drop-slot') : null;
            if (slot) {
                const targetId = slot.getAttribute('data-id');
                this.verifyMatch(itemId, targetId, slot);
            }
        });
    }

    verifyMatch(draggedId, targetId, slotElement) {
        if (!draggedId || slotElement.classList.contains('correct')) return;

        const draggedCard = document.querySelector(`.icon-card[data-id="${draggedId}"]`);

        if (draggedId === targetId) {
            // Correct match according to PRD section 6.3 (+10 pts)
            this.score += 10;
            this.streak += 1;
            this.correctCount += 1;
            this.currentMatches += 1;

            if (this.streak > 1) {
                this.score += 5; // Streak combo bonus
            }

            sounds.playSuccess();
            slotElement.classList.add('correct');
            
            // Put matched icon into slot
            const matchedItem = TOOLBAR_DATABASE.find(t => t.id === draggedId);
            const iconTarget = slotElement.querySelector('.slot-icon-target');
            if (matchedItem && iconTarget) {
                iconTarget.innerHTML = matchedItem.svg;
            }

            if (draggedCard) {
                draggedCard.classList.add('matched');
            }

            // Spawn floating success particle burst
            this.triggerParticles(slotElement);

            this.updateScoreUI();

            // Check if game complete
            if (this.currentMatches >= this.totalQuestions) {
                setTimeout(() => this.finishGame(true), 600);
            }

        } else {
            // Incorrect match according to PRD section 6.3 (-5 pts)
            this.score = Math.max(0, this.score - 5);
            this.streak = 0;
            this.wrongCount += 1;

            sounds.playError();
            slotElement.classList.add('incorrect');
            setTimeout(() => {
                slotElement.classList.remove('incorrect');
            }, 500);

            this.updateScoreUI();
        }
    }

    useHint() {
        if (this.hintsRemaining <= 0) return;
        this.hintsRemaining -= 1;

        // Find an unmatched item
        const unmatchedSlots = Array.from(document.querySelectorAll('.drop-slot:not(.correct)'));
        if (unmatchedSlots.length > 0) {
            const randomSlot = unmatchedSlots[Math.floor(Math.random() * unmatchedSlots.length)];
            const targetId = randomSlot.getAttribute('data-id');
            const matchingCard = document.querySelector(`.icon-card[data-id="${targetId}"]`);

            if (matchingCard && randomSlot) {
                sounds.playTick();
                matchingCard.style.border = '2px solid #f59e0b';
                randomSlot.style.borderColor = '#f59e0b';
                setTimeout(() => {
                    matchingCard.style.border = '';
                    randomSlot.style.borderColor = '';
                }, 2000);
            }
        }

        this.hintBtn.textContent = `💡 Petunjuk (${this.hintsRemaining})`;
        if (this.hintsRemaining === 0) {
            this.hintBtn.disabled = true;
            this.hintBtn.style.opacity = '0.5';
        }
    }

    startTimer() {
        this.timer = this.maxTime;
        this.updateTimerUI();

        this.timerInterval = setInterval(() => {
            this.timer -= 1;
            this.updateTimerUI();

            if (this.timer <= 10 && this.timer > 0) {
                sounds.playTick();
            }

            if (this.timer <= 0) {
                this.stopTimer();
                sounds.playError();
                this.finishGame(false);
            }
        }, 1000);
    }

    stopTimer() {
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
            this.timerInterval = null;
        }
    }

    updateTimerUI() {
        if (this.maxTime <= 0) return;
        this.timerText.textContent = `${this.timer} detik`;
        const percentage = (this.timer / this.maxTime) * 100;
        this.timerFill.style.width = `${percentage}%`;

        if (percentage <= 25) {
            this.timerFill.classList.add('warning');
        } else {
            this.timerFill.classList.remove('warning');
        }
    }

    updateScoreUI() {
        this.scoreDisplay.textContent = this.score;
        this.streakDisplay.textContent = `${this.streak}x`;
    }

    finishGame(isVictory) {
        this.stopTimer();

        // Calculate bonus score if timer remains
        let timeBonus = 0;
        if (isVictory && this.maxTime > 0) {
            timeBonus = this.timer * 2;
            this.score += timeBonus;
        }

        // Save Highscore
        const highscoreKey = `tb_highscore_${this.mode}`;
        const currentHigh = parseInt(localStorage.getItem(highscoreKey) || '0');
        let newHigh = false;
        if (this.score > currentHigh) {
            localStorage.setItem(highscoreKey, this.score.toString());
            newHigh = true;
        }

        // Show Modal Results
        const titleEl = document.getElementById('modal-title');
        const iconEl = document.getElementById('modal-icon');
        const scoreVal = document.getElementById('res-score');
        const accuracyVal = document.getElementById('res-accuracy');
        const timeVal = document.getElementById('res-time');
        const starsEl = document.getElementById('star-rating');

        const totalAttempts = this.correctCount + this.wrongCount;
        const accuracy = totalAttempts > 0 ? Math.round((this.correctCount / totalAttempts) * 100) : 0;
        const timeSpent = this.maxTime > 0 ? (this.maxTime - this.timer) : '--';

        scoreVal.textContent = this.score;
        accuracyVal.textContent = `${accuracy}%`;
        timeVal.textContent = typeof timeSpent === 'number' ? `${timeSpent}s` : '--';

        // Render Stars
        let stars = '⭐';
        if (accuracy >= 80 && isVictory) stars = '⭐⭐⭐';
        else if (accuracy >= 50 || isVictory) stars = '⭐⭐';
        starsEl.textContent = stars;

        if (isVictory) {
            sounds.playVictory();
            iconEl.className = 'modal-icon victory';
            iconEl.textContent = '🏆';
            titleEl.textContent = newHigh ? 'REKOR BARU!' : 'HEBAT! KAMU LULUS!';
            this.triggerParticles(document.body, 60);
        } else {
            iconEl.className = 'modal-icon gameover';
            iconEl.textContent = '⏰';
            titleEl.textContent = 'Waktu Habis!';
        }

        this.resultModal.classList.add('active');
    }

    closeResultModal() {
        this.resultModal.classList.remove('active');
    }

    openStudyGuide() {
        const grid = document.getElementById('study-guide-grid');
        grid.innerHTML = '';

        TOOLBAR_DATABASE.forEach(item => {
            const card = document.createElement('div');
            card.className = 'study-card';
            card.innerHTML = `
                <div class="study-icon">${item.svg}</div>
                <div class="study-info">
                    <h4>${item.name} <span style="font-size:0.75rem; opacity:0.7;">(${item.tab})</span></h4>
                    <p>${item.description}</p>
                    <span class="shortcut-badge">Shortcut: ${item.shortcut}</span>
                </div>
            `;
            grid.appendChild(card);
        });

        this.studyGuideModal.classList.add('active');
    }

    closeStudyGuide() {
        this.studyGuideModal.classList.remove('active');
    }

    loadHighScores() {
        ['pemula', 'normal', 'tantangan'].forEach(m => {
            const score = localStorage.getItem(`tb_highscore_${m}`) || '0';
            const el = document.getElementById(`high-${m}`);
            if (el) el.textContent = `${score} Poin`;
        });
    }

    triggerParticles(targetElement, count = 25) {
        const canvas = document.getElementById('particle-canvas');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const rect = targetElement.getBoundingClientRect();
        const originX = rect.left + rect.width / 2;
        const originY = rect.top + rect.height / 2;

        const particles = [];
        const colors = ['#10b981', '#0f6cbd', '#f59e0b', '#ec4899', '#8b5cf6'];

        for (let i = 0; i < count; i++) {
            particles.push({
                x: originX,
                y: originY,
                vx: (Math.random() - 0.5) * 12,
                vy: (Math.random() - 0.5) * 12 - 2,
                size: Math.random() * 6 + 4,
                color: colors[Math.floor(Math.random() * colors.length)],
                alpha: 1,
                decay: Math.random() * 0.03 + 0.015
            });
        }

        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            let activeCount = 0;

            particles.forEach(p => {
                if (p.alpha > 0) {
                    p.x += p.vx;
                    p.y += p.vy;
                    p.vy += 0.2; // gravity
                    p.alpha -= p.decay;

                    ctx.save();
                    ctx.globalAlpha = Math.max(0, p.alpha);
                    ctx.fillStyle = p.color;
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.restore();

                    activeCount++;
                }
            });

            if (activeCount > 0) {
                requestAnimationFrame(animate);
            } else {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
            }
        }

        requestAnimationFrame(animate);
    }
}

// Initialize Application when DOM ready
document.addEventListener('DOMContentLoaded', () => {
    window.gameApp = new ToolbarGame();
});
