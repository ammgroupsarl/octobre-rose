(() => {
  document.querySelectorAll('.er-video-load').forEach(button => {
    button.addEventListener('click', () => {
      const id = button.dataset.videoId;
      if (!/^[A-Za-z0-9_-]{11}$/.test(id || '')) return;

      const frame = document.createElement('iframe');
      frame.src = `https://www.youtube-nocookie.com/embed/${id}`;
      frame.title = button.dataset.videoTitle || 'Vidéo pédagogique';
      frame.allow = 'encrypted-media; picture-in-picture; fullscreen';
      frame.allowFullscreen = true;
      frame.referrerPolicy = 'strict-origin-when-cross-origin';

      button.parentElement.replaceChildren(frame);
      frame.focus();
    });
  });
})();