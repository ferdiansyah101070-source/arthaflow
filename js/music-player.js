/**
 * ARTHAFLOW - AMBIENT & MP3 MUSIC PLAYER
 * 3 built-in procedural relaxing tracks (Web Audio API) + local MP3/audio file playback
 */

class ArthaFlowMusicPlayer {
  constructor() {
    this.prefsKey = 'arthaflow_music_prefs_v1';
    this.builtinTracks = [
      { id: 'builtin_lofi', title: 'Lo-Fi Senja', subtitle: 'Musik Santai • Built-in', kind: 'builtin' },
      { id: 'builtin_rain', title: 'Hujan & Piano', subtitle: 'Ambient Hujan • Built-in', kind: 'builtin' },
      { id: 'builtin_focus', title: 'Fokus Malam', subtitle: 'Deep Ambient • Built-in', kind: 'builtin' }
    ];
    this.tracks = [...this.builtinTracks];
    this.currentIndex = 0;
    this.isPlaying = false;
    this.isPanelOpen = false;
    this.volume = 0.45;
    this.isMuted = false;

    // Web Audio Engine State
    this.audioCtx = null;
    this.masterGain = null;
    this.engineTimers = [];
    this.activeNodes = [];
    this.ambientElapsedSec = 0;
    this.ambientTickTimer = null;

    // Local File HTML5 Audio State
    this.htmlAudio = typeof Audio !== 'undefined' ? new Audio() : null;
    if (this.htmlAudio) {
      this.htmlAudio.preload = 'metadata';
    }

    this.loadPrefs();
    this.bindEvents();
    this.renderTrackList();
    this.updateUI();
  }

  loadPrefs() {
    try {
      const raw = localStorage.getItem(this.prefsKey);
      if (!raw) return;
      const prefs = JSON.parse(raw);
      if (typeof prefs.volume === 'number' && prefs.volume >= 0 && prefs.volume <= 1) {
        this.volume = prefs.volume;
      }
      if (typeof prefs.isMuted === 'boolean') {
        this.isMuted = prefs.isMuted;
      }
      if (prefs.trackId) {
        const idx = this.tracks.findIndex((t) => t.id === prefs.trackId);
        if (idx !== -1) this.currentIndex = idx;
      }
    } catch (e) {}
  }

  savePrefs() {
    try {
      const current = this.tracks[this.currentIndex];
      const payload = {
        volume: this.volume,
        isMuted: this.isMuted,
        trackId: current && current.kind === 'builtin' ? current.id : 'builtin_lofi'
      };
      localStorage.setItem(this.prefsKey, JSON.stringify(payload));
    } catch (e) {}
  }

  bindEvents() {
    document.getElementById('btn-music-toggle')?.addEventListener('click', () => this.togglePanel());
    document.getElementById('btn-music-close')?.addEventListener('click', () => this.closePanel());
    document.getElementById('btn-music-play')?.addEventListener('click', () => this.togglePlay());
    document.getElementById('btn-music-prev')?.addEventListener('click', () => this.prevTrack());
    document.getElementById('btn-music-next')?.addEventListener('click', () => this.nextTrack());
    document.getElementById('btn-music-mute')?.addEventListener('click', () => this.toggleMute());

    const volSlider = document.getElementById('music-volume');
    if (volSlider) {
      volSlider.value = String(Math.round(this.volume * 100));
      volSlider.addEventListener('input', (e) => {
        const nextVol = Math.max(0, Math.min(1, Number(e.target.value) / 100));
        this.setVolume(nextVol);
      });
    }

    const progressInput = document.getElementById('music-progress');
    if (progressInput) {
      progressInput.addEventListener('input', (e) => {
        const track = this.tracks[this.currentIndex];
        if (!track || track.kind !== 'file' || !this.htmlAudio || !Number.isFinite(this.htmlAudio.duration)) return;
        const pct = Math.max(0, Math.min(100, Number(e.target.value)));
        this.htmlAudio.currentTime = (pct / 100) * this.htmlAudio.duration;
      });
    }

    const fileInput = document.getElementById('music-file-input');
    document.getElementById('btn-music-upload')?.addEventListener('click', () => fileInput?.click());
    fileInput?.addEventListener('change', (e) => {
      this.addLocalFiles(e.target.files);
      e.target.value = '';
    });

    document.getElementById('music-track-list')?.addEventListener('click', (e) => {
      const delBtn = e.target.closest('.btn-remove-music-track');
      if (delBtn) {
        e.stopPropagation();
        this.removeCustomTrack(delBtn.getAttribute('data-id'));
        return;
      }
      const row = e.target.closest('.music-track-item');
      if (row) {
        const idx = Number(row.getAttribute('data-index'));
        if (Number.isInteger(idx) && idx >= 0 && idx < this.tracks.length) {
          this.selectTrack(idx, true);
        }
      }
    });

    if (this.htmlAudio) {
      this.htmlAudio.addEventListener('timeupdate', () => this.syncProgressUI());
      this.htmlAudio.addEventListener('loadedmetadata', () => this.syncProgressUI());
      this.htmlAudio.addEventListener('ended', () => this.nextTrack(true));
      this.htmlAudio.addEventListener('error', () => {
        this.isPlaying = false;
        this.updateUI();
        window.app?.showToast?.('Format file audio tidak didukung browser ini.', 'error');
      });
    }
  }

  togglePanel() {
    const panel = document.getElementById('music-mini-player');
    if (!panel) return;
    this.isPanelOpen = !this.isPanelOpen;
    panel.classList.toggle('hidden', !this.isPanelOpen);
  }

  closePanel() {
    const panel = document.getElementById('music-mini-player');
    if (!panel) return;
    this.isPanelOpen = false;
    panel.classList.add('hidden');
  }

  addLocalFiles(fileList) {
    if (!fileList || fileList.length === 0) return;
    const firstNewIndex = this.tracks.length;
    let addedCount = 0;

    Array.from(fileList).forEach((file) => {
      if (!file || (!file.type.startsWith('audio/') && !/\.(mp3|wav|ogg|m4a|aac|flac|webm)$/i.test(file.name))) {
        return;
      }
      const cleanTitle = file.name.replace(/\.[^/.]+$/, '').trim() || 'Lagu Lokal';
      const url = URL.createObjectURL(file);
      this.tracks.push({
        id: 'file_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
        title: cleanTitle,
        subtitle: 'File Audio Lokal',
        kind: 'file',
        url
      });
      addedCount += 1;
    });

    if (addedCount === 0) {
      window.app?.showToast?.('Pilih file audio (MP3/WAV/M4A/OGG).', 'warning');
      return;
    }

    this.renderTrackList();
    this.selectTrack(firstNewIndex, true);
    window.app?.showToast?.(`${addedCount} lagu lokal ditambahkan ke playlist!`, 'success');
  }

  removeCustomTrack(trackId) {
    const idx = this.tracks.findIndex((t) => t.id === trackId && t.kind === 'file');
    if (idx === -1) return;

    const [removed] = this.tracks.splice(idx, 1);
    if (removed && removed.url) {
      URL.revokeObjectURL(removed.url);
    }

    if (idx === this.currentIndex) {
      const wasPlaying = this.isPlaying;
      this.stopAllEngines();
      this.isPlaying = false;
      this.currentIndex = Math.min(idx, this.tracks.length - 1);
      if (wasPlaying) {
        this.playCurrent();
      }
    } else if (idx < this.currentIndex) {
      this.currentIndex = Math.max(0, this.currentIndex - 1);
    }

    this.renderTrackList();
    this.updateUI();
  }

  togglePlay() {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.playCurrent();
    }
  }

  pause() {
    this.isPlaying = false;
    this.stopAllEngines();
    this.updateUI();
  }

  selectTrack(index, autoplay = true) {
    if (index < 0 || index >= this.tracks.length) return;
    this.stopAllEngines();
    this.isPlaying = false;
    this.currentIndex = index;
    this.ambientElapsedSec = 0;
    this.savePrefs();
    this.renderTrackList();
    if (autoplay) {
      this.playCurrent();
    } else {
      this.updateUI();
    }
  }

  prevTrack() {
    const prev = (this.currentIndex - 1 + this.tracks.length) % this.tracks.length;
    this.selectTrack(prev, this.isPlaying);
  }

  nextTrack(forcePlay = false) {
    const next = (this.currentIndex + 1) % this.tracks.length;
    this.selectTrack(next, forcePlay || this.isPlaying);
  }

  setVolume(val) {
    this.volume = val;
    if (val > 0 && this.isMuted) this.isMuted = false;
    this.applyVolume();
    this.savePrefs();
    this.updateVolumeUI();
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    this.applyVolume();
    this.savePrefs();
    this.updateVolumeUI();
  }

  getEffectiveVolume() {
    return this.isMuted ? 0 : this.volume;
  }

  applyVolume() {
    const vol = this.getEffectiveVolume();
    if (this.masterGain && this.audioCtx) {
      this.masterGain.gain.setTargetAtTime(vol * 0.45, this.audioCtx.currentTime, 0.04);
    }
    if (this.htmlAudio) {
      this.htmlAudio.volume = vol;
    }
  }

  stopAllEngines() {
    this.engineTimers.forEach((id) => {
      clearInterval(id);
      clearTimeout(id);
    });
    this.engineTimers = [];

    if (this.ambientTickTimer) {
      clearInterval(this.ambientTickTimer);
      this.ambientTickTimer = null;
    }

    this.activeNodes.forEach((node) => {
      try {
        if (typeof node.stop === 'function') node.stop();
      } catch (e) {}
      try {
        if (typeof node.disconnect === 'function') node.disconnect();
      } catch (e) {}
    });
    this.activeNodes = [];

    if (this.htmlAudio) {
      this.htmlAudio.pause();
    }
  }

  ensureAudioContext() {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!this.audioCtx) {
      this.audioCtx = new Ctx();
      this.masterGain = this.audioCtx.createGain();
      this.masterGain.gain.value = this.getEffectiveVolume() * 0.45;
      this.masterGain.connect(this.audioCtx.destination);
    }
    if (this.audioCtx.state === 'suspended') {
      this.audioCtx.resume().catch(() => {});
    }
    this.applyVolume();
    return this.audioCtx;
  }

  async playCurrent() {
    const track = this.tracks[this.currentIndex];
    if (!track) return;

    this.stopAllEngines();

    if (track.kind === 'file') {
      if (!this.htmlAudio) return;
      if (this.htmlAudio.src !== track.url) {
        this.htmlAudio.src = track.url;
      }
      this.htmlAudio.volume = this.getEffectiveVolume();
      try {
        await this.htmlAudio.play();
        this.isPlaying = true;
      } catch (e) {
        this.isPlaying = false;
        window.app?.showToast?.('Klik tombol Putar untuk memulai audio.', 'info');
      }
      this.renderTrackList();
      this.updateUI();
      return;
    }

    const ctx = this.ensureAudioContext();
    if (!ctx) {
      window.app?.showToast?.('Browser tidak mendukung Web Audio.', 'warning');
      return;
    }

    this.isPlaying = true;
    this.startBuiltinTrack(track.id, ctx);
    this.ambientTickTimer = setInterval(() => {
      this.ambientElapsedSec += 1;
      this.syncProgressUI();
    }, 1000);
    this.renderTrackList();
    this.updateUI();
  }

  startBuiltinTrack(trackId, ctx) {
    if (trackId === 'builtin_lofi') {
      this.startLofiEngine(ctx);
    } else if (trackId === 'builtin_rain') {
      this.startRainPianoEngine(ctx);
    } else {
      this.startFocusPadEngine(ctx);
    }
  }

  playSoftTone(ctx, dest, freq, durationSec, peakGain = 0.08, type = 'triangle', detuneCents = 0) {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (detuneCents) osc.detune.setValueAtTime(detuneCents, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.12);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc.connect(gain);
    gain.connect(dest);
    osc.start(now);
    osc.stop(now + durationSec + 0.05);
    this.activeNodes.push(osc, gain);
  }

  startLofiEngine(ctx) {
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 920;
    filter.Q.value = 0.7;
    filter.connect(this.masterGain);
    this.activeNodes.push(filter);

    const chords = [
      [174.61, 220.00, 261.63, 329.63], // Fmaj7
      [164.81, 196.00, 246.94, 293.66], // Em7
      [146.83, 174.61, 220.00, 329.63], // Dm9
      [130.81, 164.81, 196.00, 246.94]  // Cmaj7
    ];
    let step = 0;

    const tick = () => {
      if (!this.isPlaying) return;
      const chord = chords[step % chords.length];
      chord.forEach((freq, i) => {
        const delayMs = i * 45;
        const tid = setTimeout(() => {
          if (!this.isPlaying) return;
          this.playSoftTone(ctx, filter, freq, 3.1, 0.065, 'triangle', i % 2 === 0 ? -4 : 4);
        }, delayMs);
        this.engineTimers.push(tid);
      });

      // Warm sub-bass pulse
      this.playSoftTone(ctx, filter, chord[0] / 2, 1.4, 0.11, 'sine', 0);
      step += 1;
    };

    tick();
    const interval = setInterval(tick, 3200);
    this.engineTimers.push(interval);
  }

  startRainPianoEngine(ctx) {
    // Seamless soft pink-ish rain noise buffer
    const bufferSize = ctx.sampleRate * 3;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.950 * b2 + white * 0.048;
      data[i] = (b0 + b1 + b2 + white * 0.015) * 0.45;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const rainFilter = ctx.createBiquadFilter();
    rainFilter.type = 'lowpass';
    rainFilter.frequency.value = 680;

    const rainGain = ctx.createGain();
    rainGain.gain.value = 0.24;

    noise.connect(rainFilter);
    rainFilter.connect(rainGain);
    rainGain.connect(this.masterGain);
    noise.start();
    this.activeNodes.push(noise, rainFilter, rainGain);

    // Delicate pentatonic piano chimes
    const pianoFilter = ctx.createBiquadFilter();
    pianoFilter.type = 'lowpass';
    pianoFilter.frequency.value = 1400;
    pianoFilter.connect(this.masterGain);
    this.activeNodes.push(pianoFilter);

    const scale = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25, 587.33, 659.25];
    const playNote = () => {
      if (!this.isPlaying) return;
      const freq = scale[Math.floor(Math.random() * scale.length)];
      this.playSoftTone(ctx, pianoFilter, freq, 2.6, 0.075, 'sine', 0);
      if (Math.random() > 0.55) {
        const tid = setTimeout(() => {
          if (!this.isPlaying) return;
          this.playSoftTone(ctx, pianoFilter, freq * 1.5, 2.2, 0.04, 'triangle', 3);
        }, 420);
        this.engineTimers.push(tid);
      }
    };

    playNote();
    const interval = setInterval(playNote, 2400);
    this.engineTimers.push(interval);
  }

  startFocusPadEngine(ctx) {
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 620;
    filter.Q.value = 1.2;

    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.value = 0.08;
    lfoGain.gain.value = 220;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();

    const padGain = ctx.createGain();
    padGain.gain.value = 0.0001;
    padGain.gain.exponentialRampToValueAtTime(0.32, ctx.currentTime + 1.5);

    filter.connect(padGain);
    padGain.connect(this.masterGain);
    this.activeNodes.push(filter, lfo, lfoGain, padGain);

    const freqs = [130.81, 196.00, 293.66, 329.63, 493.88];
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.value = f;
      osc.detune.value = (idx - 2) * 5;
      const voiceGain = ctx.createGain();
      voiceGain.gain.value = idx === 0 ? 0.28 : 0.13;
      osc.connect(voiceGain);
      voiceGain.connect(filter);
      osc.start();
      this.activeNodes.push(osc, voiceGain);
    });
  }

  formatDuration(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }

  syncProgressUI() {
    const track = this.tracks[this.currentIndex];
    const progressEl = document.getElementById('music-progress');
    const curEl = document.getElementById('music-time-cur');
    const durEl = document.getElementById('music-time-dur');
    if (!track || !progressEl || !curEl || !durEl) return;

    if (track.kind === 'file' && this.htmlAudio) {
      const cur = this.htmlAudio.currentTime || 0;
      const dur = this.htmlAudio.duration || 0;
      progressEl.disabled = !Number.isFinite(dur) || dur <= 0;
      progressEl.value = dur > 0 ? String((cur / dur) * 100) : '0';
      curEl.textContent = this.formatDuration(cur);
      durEl.textContent = dur > 0 ? this.formatDuration(dur) : '0:00';
    } else {
      progressEl.disabled = true;
      progressEl.value = this.isPlaying ? String((this.ambientElapsedSec % 120) * (100 / 120)) : '0';
      curEl.textContent = this.formatDuration(this.ambientElapsedSec);
      durEl.textContent = '∞';
    }
  }

  updateVolumeUI() {
    const volSlider = document.getElementById('music-volume');
    const muteBtn = document.getElementById('btn-music-mute');
    if (volSlider) volSlider.value = String(Math.round((this.isMuted ? 0 : this.volume) * 100));
    if (muteBtn) {
      muteBtn.innerHTML = this.isMuted || this.volume === 0
        ? `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" x2="16" y1="9" y2="15"/><line x1="16" x2="22" y1="9" y2="15"/></svg>`
        : `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`;
    }
  }

  updateUI() {
    const track = this.tracks[this.currentIndex] || this.tracks[0];
    const titleEl = document.getElementById('music-track-title');
    const subEl = document.getElementById('music-track-sub');
    const playBtn = document.getElementById('btn-music-play');
    const eqBars = document.getElementById('music-eq-bars');
    const headerDot = document.getElementById('music-playing-dot');
    const headerBtn = document.getElementById('btn-music-toggle');

    if (titleEl && track) titleEl.textContent = track.title;
    if (subEl && track) subEl.textContent = track.subtitle;

    if (playBtn) {
      playBtn.setAttribute('aria-label', this.isPlaying ? 'Jeda Musik' : 'Putar Musik');
      playBtn.innerHTML = this.isPlaying
        ? `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>`
        : `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 3 20 12 6 21 6 3"/></svg>`;
    }

    if (eqBars) eqBars.classList.toggle('playing', this.isPlaying);
    if (headerDot) headerDot.classList.toggle('hidden', !this.isPlaying);
    if (headerBtn) headerBtn.classList.toggle('music-header-active', this.isPlaying);

    this.updateVolumeUI();
    this.syncProgressUI();
  }

  escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  renderTrackList() {
    const listEl = document.getElementById('music-track-list');
    if (!listEl) return;

    listEl.innerHTML = this.tracks.map((t, idx) => {
      const isActive = idx === this.currentIndex;
      const badge = t.kind === 'file' ? 'MP3' : 'Built-in';
      const delBtn = t.kind === 'file'
        ? `<button type="button" class="btn-remove-music-track p-1 rounded text-slate-400 hover:text-rose-400 transition-colors" data-id="${this.escapeHtml(t.id)}" title="Hapus dari playlist">×</button>`
        : '';

      return `
        <div class="music-track-item flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg cursor-pointer text-[11px] transition-colors ${isActive ? 'active' : ''}" data-index="${idx}">
          <div class="flex items-center gap-2 min-w-0">
            <span class="w-1.5 h-1.5 rounded-full shrink-0 ${isActive ? 'bg-indigo-400' : 'bg-slate-500/50'}"></span>
            <span class="truncate font-medium">${this.escapeHtml(t.title)}</span>
          </div>
          <div class="flex items-center gap-1 shrink-0">
            <span class="music-track-badge text-[9px] px-1.5 py-0.5 rounded font-semibold">${badge}</span>
            ${delBtn}
          </div>
        </div>
      `;
    }).join('');
  }
}

if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', () => {
    window.musicPlayer = new ArthaFlowMusicPlayer();
  });
}
