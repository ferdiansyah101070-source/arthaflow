/**
 * ARTHAFLOW - INVISIBLE BACKGROUND MUSIC CONTROLLER
 * Auto-plays TULUS - Teh Hijau in a continuous infinite loop with zero visible UI.
 */

class ArthaFlowBackgroundMusic {
  constructor() {
    this.videoIds = ['RO75uUZiAw0', 'zyLmavBAY7k']; // TULUS - Teh Hijau (Official Lyric Video primary, Official MV fallback)
    this.videoIndex = 0;
    this.hostId = 'bgm-youtube-host';
    this.player = null;
    this.isReady = false;
    this.unlocked = false;
    this.pendingUnlock = false;
    this.targetVolume = 65;
    this.gestureHandler = null;
    this.watchdogTimer = null;

    this.bindGestureUnlock();
    this.bindLifecycleWatchdog();
    this.loadYouTubeIframeAPI();
  }

  loadYouTubeIframeAPI() {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;

    if (window.YT && typeof window.YT.Player === 'function') {
      this.createPlayer();
      return;
    }

    const prevReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (typeof prevReady === 'function') {
        try { prevReady(); } catch (e) {}
      }
      this.createPlayer();
    };

    if (!document.querySelector('script[src*="youtube.com/iframe_api"]')) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      tag.async = true;
      document.head.appendChild(tag);
    }
  }

  createPlayer() {
    const host = document.getElementById(this.hostId);
    if (!host || this.player || !window.YT || typeof window.YT.Player !== 'function') return;

    const primaryId = this.videoIds[this.videoIndex];
    this.player = new window.YT.Player(this.hostId, {
      width: '200',
      height: '200',
      videoId: primaryId,
      playerVars: {
        autoplay: 1,
        mute: 1,
        loop: 1,
        playlist: primaryId,
        controls: 0,
        disablekb: 1,
        fs: 0,
        modestbranding: 1,
        playsinline: 1,
        rel: 0,
        origin: window.location.origin
      },
      events: {
        onReady: (e) => this.handleReady(e),
        onStateChange: (e) => this.handleStateChange(e),
        onError: () => this.handleError()
      }
    });
  }

  handleReady(event) {
    this.isReady = true;
    const p = event && event.target ? event.target : this.player;
    if (!p) return;

    try {
      const iframe = typeof p.getIframe === 'function' ? p.getIframe() : null;
      if (iframe) {
        iframe.setAttribute('allow', 'autoplay; encrypted-media; picture-in-picture');
        iframe.setAttribute('tabindex', '-1');
      }
      p.setVolume(this.targetVolume);
    } catch (e) {}

    if (this.pendingUnlock || !document.documentElement.classList.contains('auth-locked')) {
      this.attemptUnmutePlay();
    } else {
      try {
        p.mute();
        p.playVideo();
      } catch (e) {}
    }
  }

  attemptUnmutePlay() {
    if (!this.player || !this.isReady) {
      this.pendingUnlock = true;
      return false;
    }

    try {
      this.player.setVolume(this.targetVolume);
      this.player.unMute();
      this.player.playVideo();
    } catch (e) {
      return false;
    }

    setTimeout(() => {
      if (!this.player || !window.YT) return;
      try {
        const state = this.player.getPlayerState();
        const isMuted = typeof this.player.isMuted === 'function' ? this.player.isMuted() : true;
        if (state === window.YT.PlayerState.PLAYING && !isMuted) {
          this.unlocked = true;
          this.pendingUnlock = false;
          this.removeGestureUnlock();
        } else if (!this.unlocked) {
          this.player.mute();
          this.player.playVideo();
        }
      } catch (e) {}
    }, 450);

    return true;
  }

  tryAutoPlay() {
    this.pendingUnlock = true;
    return this.attemptUnmutePlay();
  }

  handleStateChange(event) {
    if (!window.YT || !this.player) return;
    const state = event ? event.data : null;

    if (state === window.YT.PlayerState.ENDED) {
      try {
        this.player.seekTo(0, true);
        this.player.playVideo();
      } catch (e) {}
      return;
    }

    if (state === window.YT.PlayerState.PLAYING) {
      try {
        const isMuted = typeof this.player.isMuted === 'function' ? this.player.isMuted() : true;
        if (!isMuted) {
          this.unlocked = true;
          this.pendingUnlock = false;
          this.removeGestureUnlock();
        }
      } catch (e) {}
    }
  }

  handleError() {
    if (this.videoIndex + 1 < this.videoIds.length && this.player) {
      this.videoIndex += 1;
      const nextId = this.videoIds[this.videoIndex];
      try {
        this.player.loadVideoById({ videoId: nextId });
        if (this.unlocked || this.pendingUnlock) {
          this.player.unMute();
          this.player.setVolume(this.targetVolume);
        }
        this.player.playVideo();
      } catch (e) {}
    }
  }

  bindGestureUnlock() {
    if (typeof window === 'undefined') return;
    this.gestureHandler = () => {
      if (this.unlocked) {
        this.removeGestureUnlock();
        return;
      }
      this.tryAutoPlay();
    };
    window.addEventListener('pointerdown', this.gestureHandler, { capture: true, passive: true });
    window.addEventListener('click', this.gestureHandler, { capture: true, passive: true });
    window.addEventListener('touchstart', this.gestureHandler, { capture: true, passive: true });
    window.addEventListener('keydown', this.gestureHandler, { capture: true, passive: true });
  }

  removeGestureUnlock() {
    if (!this.gestureHandler || typeof window === 'undefined') return;
    window.removeEventListener('pointerdown', this.gestureHandler, true);
    window.removeEventListener('click', this.gestureHandler, true);
    window.removeEventListener('touchstart', this.gestureHandler, true);
    window.removeEventListener('keydown', this.gestureHandler, true);
    this.gestureHandler = null;
  }

  bindLifecycleWatchdog() {
    if (typeof document === 'undefined') return;

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && this.unlocked && this.player && this.isReady && window.YT) {
        try {
          const state = this.player.getPlayerState();
          if (state === window.YT.PlayerState.ENDED || state === window.YT.PlayerState.PAUSED) {
            this.player.playVideo();
          }
        } catch (e) {}
      }
    });

    this.watchdogTimer = setInterval(() => {
      if (document.hidden || !this.unlocked || !this.player || !this.isReady || !window.YT) return;
      try {
        const state = this.player.getPlayerState();
        if (state === window.YT.PlayerState.ENDED || state === window.YT.PlayerState.CUED) {
          this.player.seekTo(0, true);
          this.player.playVideo();
        }
      } catch (e) {}
    }, 5000);
  }
}

if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', () => {
    window.musicPlayer = new ArthaFlowBackgroundMusic();
  });
}
