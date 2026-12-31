// 两处播放器共用同一支 10 秒短片。只在实际可见、允许播放时启用原生自动播放。
function createGiftFilm(video, { progress, update, ended }) {
  let active = false, ticket = 0, watchdog, retry, sequence = null;
  const seconds = 10;
  const source = campaignMedia.spot;

  function stopTasks() {
    ticket++;
    clearTimeout(watchdog);
    clearTimeout(retry);
    video.autoplay = false;
  }

  // 省电模式或应用内浏览器可能连静音视频都无法启动。
  // 只有在这种情况下才请求同一支短片的无声逐帧画面，每张图对应一秒。
  function useFrames() {
    if (!active || sequence) return;
    stopTasks();
    const canvas = document.createElement('canvas');
    canvas.width = 640;
    canvas.height = 360;
    canvas.className = 'film-frames';
    canvas.setAttribute('aria-hidden', 'true');
    const ctx = canvas.getContext('2d');
    if (!ctx) return finish();
    const pictures = new Map();
    let time = video.currentTime || 0, last = 0, drawn = -1, frame = 0, timeout;
    function sheet(i) {
      if (!pictures.has(i)) {
        const img = new Image();
        img.src = './assets/film/frame-' + i + '.webp';
        pictures.set(i, img);
      }
      return pictures.get(i);
    }
    function paint() {
      const n = Math.min(159, Math.floor(time * 16));
      const i = Math.floor(n / 16);
      const img = sheet(i);
      if (i < 9) sheet(i + 1);
      for (const k of pictures.keys()) if (k < i || k > i + 1) pictures.delete(k);
      if (!img.complete || !img.naturalWidth) {
        if (active && !timeout) timeout = setTimeout(finish, 10000);
        return false;
      }
      clearTimeout(timeout);
      timeout = 0;
      if (n !== drawn) {
        ctx.drawImage(img, n % 4 * 640, Math.floor(n % 16 / 4) * 360, 640, 360, 0, 0, 640, 360);
        drawn = n;
        progress(time);
      }
      return true;
    }
    function tick(now) {
      frame = 0;
      if (!active || !sequence) return;
      if (paint() && last) time += Math.min(150, now - last) / 1000;
      last = now;
      if (time >= seconds) return finish();
      frame = requestAnimationFrame(tick);
    }
    video.pause();
    video.muted = true;
    video.after(canvas);
    video.hidden = true;
    sequence = {
      get time() { return time; },
      seek(t) { time = t; paint(); },
      play() { if (!frame) frame = requestAnimationFrame(tick); },
      pause() { cancelAnimationFrame(frame); frame = last = 0; clearTimeout(timeout); timeout = 0; },
      remove() { this.pause(); canvas.remove(); video.hidden = false; pictures.clear(); }
    };
    video.classList.add('ready');
    sequence.play();
    update();
  }

  function clearFrames() {
    sequence?.remove();
    sequence = null;
  }
  function pause() {
    active = false;
    stopTasks();
    sequence?.pause();
    video.pause();
  }
  function finish() {
    if (!active) return;
    pause();
    ended();
  }
  function prepare(muted) {
    pause();
    clearFrames();
    video.muted = muted;
    if (!video.getAttribute('src') || video.error) video.src = source;
    else video.currentTime = 0;
    progress(0);
    update();
  }
  function checkProgress() {
    clearTimeout(watchdog);
    const start = video.currentTime;
    watchdog = setTimeout(() => {
      if (active && !sequence && video.currentTime <= start + 0.05) useFrames();
    }, 5200);
  }
  function startNative(interrupted = false) {
    if (!active || sequence) return;
    stopTasks();
    const current = ticket;
    video.autoplay = true;
    // 启动尚未完成时不要露出需要手动点按的播放按钮。
    update();
    checkProgress();
    const blocked = (err) => {
      if (current !== ticket || !active || sequence || document.hidden) return;
      if (err.name === 'AbortError' && !interrupted) {
        retry = setTimeout(() => startNative(true), 160);
      } else if (!video.muted && !video.error) {
        video.muted = true;
        startNative();
      } else useFrames();
    };
    try { video.play()?.catch(blocked); } catch (err) { blocked(err); }
  }
  function play() {
    if (active || document.hidden) return;
    active = true;
    if (sequence) sequence.play();
    else startNative();
  }
  function setMuted(muted) {
    if (!muted && sequence) {
      // 访客主动开声后，在原有进度上切回音视频。
      const t = sequence.time;
      clearFrames();
      if (video.error) video.src = source;
      video.currentTime = t;
      video.muted = false;
      if (active) startNative();
    } else video.muted = muted;
    update();
  }
  video.onplaying = () => {
    if (!active || sequence) {
      video.pause();
      return;
    }
    video.classList.add('ready');
    update();
  };
  video.ontimeupdate = () => {
    if (sequence) return;
    progress(video.currentTime);
  };
  video.onwaiting = () => { if (active && !sequence) checkProgress(); };
  video.onended = () => { if (!sequence) finish(); };
  video.onerror = useFrames;
  video.onvolumechange = update;
  return {
    prepare, play, pause, setMuted,
    seek(t) {
      if (sequence) sequence.seek(t);
      else if (video.readyState) video.currentTime = t;
      progress(t);
    },
    dispose() {
      pause();
      clearFrames();
      video.onplaying = video.onwaiting = video.onended = video.ontimeupdate = video.onerror = video.onvolumechange = null;
      video.removeAttribute('src');
      video.load();
    }
  };
}
