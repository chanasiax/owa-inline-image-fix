// The server's CSP "script-src-attr 'none'" blocks OWA's inline onload that swaps the
// 1x1 placeholder of cid: images for the real attachment, so call OWA's loader ourselves.

// Load() is async and the src stays the placeholder until it finishes; a second call leaves a stuck spinner.
const started = new WeakSet();

const loadInlineImages = () => {
  if (typeof InlineImageLoader === 'undefined') return;
  for (const img of document.querySelectorAll('img[originalsrc^="cid:"][src^="data:image/gif"]')) {
    if (started.has(img)) continue;
    started.add(img);
    try {
      InlineImageLoader.GetLoader().Load(img);
    } catch (e) {
      console.error('OWA inline image fix:', e);
    }
  }
};

new MutationObserver(loadInlineImages).observe(document.documentElement, { childList: true, subtree: true });
loadInlineImages();
