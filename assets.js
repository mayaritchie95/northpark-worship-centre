/* NorthPark Worship Centre - image map (external WebP files) */
window.NP_ASSETS = {
  "LOGO": "images/logo.webp",
  "IMG0": "images/img0.webp",
  "IMG1": "images/img1.webp",
  "IMG2": "images/img2.webp",
  "IMG3": "images/img3.webp",
  "IMG4": "images/img4.webp",
  "IMG5": "images/img5.webp",
  "IMG6": "images/img6.webp",
  "IMG7": "images/img7.webp",
  "IMG8": "images/img8.webp",
  "IMG9": "images/img9.webp",
  "IMG10": "images/img10.webp",
  "IMG11": "images/img11.webp",
  "IMG12": "images/img12.webp",
  "IMG13": "images/img13.webp",
  "IMG14": "images/img14.webp",
  "IMG15": "images/img15.webp",
  "IMG16": "images/img16.webp",
  "IMG17": "images/img17.webp",
  "IMG18": "images/img18.webp",
  "IMG19": "images/img19.webp",
  "IMG20": "images/img20.webp",
  "IMG21": "images/img21.webp",
  "IMG22": "images/img22.webp",
  "IMG23": "images/img23.webp",
  "IMG24": "images/img24.webp",
  "IMG25": "images/img25.webp",
  "IMG26": "images/img26.webp",
};

/* Swap in images from NP_ASSETS — hero + logo load immediately, everything else lazy-loads when it scrolls near view */
(function(){
  var A = window.NP_ASSETS || {};
  function applyImg(el){
    var k = el.getAttribute('data-img');
    if(k && A[k] && !el.dataset.npDone){ el.dataset.npDone = '1'; el.src = A[k]; }
  }
  function applyBg(el){
    var k = el.getAttribute('data-bg');
    if(!k || !A[k] || el.dataset.npDone) return;
    el.dataset.npDone = '1';
    var overlay = el.getAttribute('data-bg-overlay') || '';
    if(!overlay){
      if(el.classList.contains('slide-bg')){
        overlay = 'linear-gradient(90deg,rgba(9,18,30,0.82) 0%,rgba(9,18,30,0.55) 45%,rgba(9,18,30,0.25) 100%)';
      } else if(el.classList.contains('tile-bg')){
        overlay = 'linear-gradient(180deg,rgba(9,18,30,0.15) 0%,rgba(9,18,30,0.70) 100%)';
      } else if(el.classList.contains('page-hdr')){
        overlay = 'linear-gradient(rgba(5,12,22,0.72),rgba(5,12,22,0.72))';
      }
    }
    el.style.backgroundImage = overlay ? overlay + ',url(' + A[k] + ')' : 'url(' + A[k] + ')';
    el.style.backgroundSize = 'cover';
    el.style.backgroundPosition = 'center';
  }
  function run(){
    // Load the hero slides and logo right away (above the fold)
    document.querySelectorAll('[data-bg].slide-bg').forEach(applyBg);
    document.querySelectorAll('img[data-img]').forEach(function(el){
      if(el.getAttribute('data-img') === 'LOGO') applyImg(el);
    });
    // Lazy-load the rest as they approach the viewport
    var rest = [].slice.call(document.querySelectorAll('[data-bg]:not([data-np-done]), img[data-img]:not([data-np-done])'));
    if('IntersectionObserver' in window){
      var io = new IntersectionObserver(function(entries, obs){
        entries.forEach(function(e){
          if(e.isIntersecting){
            var t = e.target;
            if(t.hasAttribute('data-bg')) applyBg(t); else applyImg(t);
            obs.unobserve(t);
          }
        });
      }, {rootMargin: '400px 0px'});
      rest.forEach(function(el){ io.observe(el); });
    } else {
      rest.forEach(function(el){ if(el.hasAttribute('data-bg')) applyBg(el); else applyImg(el); });
    }
  }
  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', run);
  } else {
    run();
  }
})();
