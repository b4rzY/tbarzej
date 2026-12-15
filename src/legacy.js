// Keep bookmarks into the original continuous portfolio working.
(() => {
  const anchors = new Set([
    'work','recent-projects','nami','city-project','spatial-workspace','learning-playground',
    'finding-interface','caso-bancario','gozo','background','capacidades','focus','approach',
    'security','toolkit','workflow-city','qr-studio','glass-playground','code-art','motion-studies','contact'
  ]);
  function restoreBookmark() {
    if (!anchors.has(location.hash.slice(1))) return;
    const target = location.protocol === 'file:' ? './inmersivo/index.html' : './inmersivo/';
    location.replace(target + location.search + location.hash);
  }
  restoreBookmark();
  window.addEventListener('hashchange', restoreBookmark);
})();
