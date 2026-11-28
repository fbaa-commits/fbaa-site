(function () {
  var q = new URLSearchParams(window.location.search);
  if (q.has('still')) document.documentElement.classList.add('is-still');

  var v = document.querySelector('.bg-video');
  if (!v || document.documentElement.classList.contains('is-still')) {
    if (v) v.classList.add('is-absent');
    return;
  }
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) {
    v.classList.add('is-absent');
    return;
  }
  function hide() { v.classList.add('is-absent'); v.classList.remove('is-ready'); }
  function show() { v.classList.add('is-ready'); v.classList.remove('is-absent'); }
  v.addEventListener('error', hide, true);
  v.addEventListener('loadeddata', show);
  v.addEventListener('canplay', show);
  // If the file is not there yet, hide the element so the still poster remains clean.
  var src = v.querySelector('source');
  if (src && src.src) {
    fetch(src.src, { method: 'HEAD' }).then(function (r) {
      if (!r.ok) hide();
    }).catch(hide);
  }
})();
