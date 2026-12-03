// Sonidos (generados, sin archivos), vibración y confeti.
import { Haptics, ImpactStyle, NotificationType } from '@capacitor/haptics';
import { S } from './store.js';

let ctx = null;
const ac = () => (ctx ||= new (window.AudioContext || window.webkitAudioContext)());

function tone(freq, start, dur, type = 'sine', vol = 0.18) {
  const c = ac();
  const o = c.createOscillator(); const g = c.createGain();
  o.type = type; o.frequency.value = freq;
  g.gain.setValueAtTime(0, c.currentTime + start);
  g.gain.linearRampToValueAtTime(vol, c.currentTime + start + 0.01);
  g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + start + dur);
  o.connect(g).connect(c.destination);
  o.start(c.currentTime + start); o.stop(c.currentTime + start + dur + 0.05);
}

export function sfx(kind) {
  if (!S.settings.sound) return;
  try {
    if (kind === 'ok') { tone(784, 0, 0.12, 'triangle'); tone(1175, 0.09, 0.22, 'triangle'); }
    else if (kind === 'bad') { tone(220, 0, 0.18, 'square', 0.08); tone(185, 0.12, 0.25, 'square', 0.08); }
    else if (kind === 'tap') tone(600, 0, 0.05, 'sine', 0.08);
    else if (kind === 'win') [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, i * 0.11, 0.25, 'triangle', 0.16));
    else if (kind === 'level') [392, 523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.09, 0.35, 'triangle', 0.16));
  } catch {}
}

export function buzz(kind) {
  if (!S.settings.vibration) return;
  try {
    if (kind === 'ok') Haptics.impact({ style: ImpactStyle.Light });
    else if (kind === 'bad') Haptics.notification({ type: NotificationType.Error });
    else if (kind === 'win') Haptics.notification({ type: NotificationType.Success });
    else Haptics.selectionChanged?.();
  } catch {}
}

export function confetti(host = document.body, n = 90) {
  const box = document.createElement('div');
  box.className = 'confetti';
  const cols = ['#ff4d6d', '#ffcc33', '#1cb0f6', '#58cc02', '#ce82ff', '#ff9600'];
  for (let i = 0; i < n; i++) {
    const p = document.createElement('i');
    p.style.left = Math.random() * 100 + '%';
    p.style.background = cols[i % cols.length];
    p.style.animationDelay = Math.random() * 0.6 + 's';
    p.style.animationDuration = 1.8 + Math.random() * 1.4 + 's';
    p.style.transform = `rotate(${Math.random() * 360}deg)`;
    box.appendChild(p);
  }
  host.appendChild(box);
  setTimeout(() => box.remove(), 4000);
}
