// Voz japonesa (leer) y reconocimiento de voz (escuchar), con plan B para navegador.
import { Capacitor } from '@capacitor/core';
import { TextToSpeech } from '@capacitor-community/text-to-speech';
import { SpeechRecognition } from '@capacitor-community/speech-recognition';
import { S } from './store.js';

const native = Capacitor.isNativePlatform();
let jaVoices = null; // [{index, name}]

export async function listVoices() {
  if (jaVoices) return jaVoices;
  try {
    if (native) {
      const { voices } = await TextToSpeech.getSupportedVoices();
      jaVoices = voices.map((v, i) => ({ index: i, name: v.name, lang: v.lang })).filter((v) => /^ja/i.test(v.lang));
    } else {
      const vs = window.speechSynthesis?.getVoices() || [];
      jaVoices = vs.map((v, i) => ({ index: i, name: v.name, lang: v.lang })).filter((v) => /^ja/i.test(v.lang));
    }
  } catch { jaVoices = []; }
  return jaVoices;
}

export async function hasJapaneseVoice() {
  try {
    if (native) return (await TextToSpeech.isLanguageSupported({ lang: 'ja-JP' })).supported;
    return (await listVoices()).length > 0;
  } catch { return false; }
}
export const installVoice = () => (native ? TextToSpeech.openInstall().catch(() => {}) : null);

// Lee en japonés. Quita los espacios que usamos para separar palabras.
export async function say(text, { slow = false } = {}) {
  const clean = text.replace(/\s+/g, '').replace(/[？]/g, '？');
  const rate = (S.settings.voiceRate || 0.9) * (slow ? 0.6 : 1);
  try {
    if (native) {
      await TextToSpeech.stop().catch(() => {});
      const opt = { text: clean, lang: 'ja-JP', rate, pitch: 1.05, volume: 1, category: 'playback', queueStrategy: 0 };
      if (S.settings.voice >= 0) opt.voice = S.settings.voice;
      await TextToSpeech.speak(opt);
    } else if (window.speechSynthesis) {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(clean);
      u.lang = 'ja-JP'; u.rate = rate;
      const vs = speechSynthesis.getVoices();
      if (S.settings.voice >= 0 && vs[S.settings.voice]) u.voice = vs[S.settings.voice];
      speechSynthesis.speak(u);
    }
  } catch (e) { console.warn('tts', e); }
}

// ---------- Reconocimiento ----------
export async function srAvailable() {
  try {
    if (native) return (await SpeechRecognition.available()).available;
    return !!(window.SpeechRecognition || window.webkitSpeechRecognition);
  } catch { return false; }
}

// Escucha una frase en japonés. Devuelve una lista de posibles transcripciones.
// Lanza 'denied' si no hay permiso.
export async function listen() {
  if (native) {
    let perm = await SpeechRecognition.checkPermissions();
    if (perm.speechRecognition !== 'granted') perm = await SpeechRecognition.requestPermissions();
    if (perm.speechRecognition !== 'granted') throw new Error('denied');
    const r = await SpeechRecognition.start({ language: 'ja-JP', maxResults: 5, partialResults: false, popup: false });
    return r.matches || [];
  }
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) throw new Error('unavailable');
  return new Promise((res, rej) => {
    const r = new SR();
    r.lang = 'ja-JP'; r.maxAlternatives = 5; r.interimResults = false;
    r.onresult = (e) => res(Array.from(e.results[0]).map((a) => a.transcript));
    r.onerror = (e) => rej(new Error(e.error === 'not-allowed' ? 'denied' : e.error));
    r.onend = () => res([]);
    r.start();
  });
}
export const stopListening = () => (native ? SpeechRecognition.stop().catch(() => {}) : null);
