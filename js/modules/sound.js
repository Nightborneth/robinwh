import { $ } from './helpers.js';

export function initSound() {
  const audio = $('#site-music');
  const slider = $('#sound-slider');
  if (!audio || !slider) return;

  audio.volume = Number(slider.value) / 100;
  audio.muted = false;

  const events = ['pointerdown', 'mousedown', 'touchstart', 'keydown', 'wheel', 'scroll'];

  const clearResumeListeners = () => {
    events.forEach((evt) => document.removeEventListener(evt, resume, { capture: true }));
  };

  const resume = () => {
    clearResumeListeners();
    audio.play().catch(() => {});
  };

  const armResumeListeners = () => {
    events.forEach((evt) => document.addEventListener(evt, resume, { passive: true, capture: true }));
  };

  const tryAutoplay = () => {
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise.then(clearResumeListeners).catch(armResumeListeners);
    }
  };

  tryAutoplay();

  slider.addEventListener('input', () => {
    audio.volume = Number(slider.value) / 100;
    if (audio.paused) audio.play().catch(() => {});
  });
}
