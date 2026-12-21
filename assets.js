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

/* Swap in images from NP_ASSETS */
(function(){
  function applyAssets(){
    // <img data-img="IMGx">
    document.querySelectorAll('img[data-img]').forEach(function(el){
      var k = el.getAttribute('data-img');
      if(window.NP_ASSETS[k]) el.src = window.NP_ASSETS[k];
    });
    // elements with data-bg="IMGx" (background images)
    document.querySelectorAll('[data-bg]').forEach(function(el){
      var k = el.getAttribute('data-bg');
      if(window.NP_ASSETS[k]){
        var overlay = el.getAttribute('data-bg-overlay') || '';
        // Apply dark overlays for text legibility based on element type
        if(!overlay){
          if(el.classList.contains('slide-bg')){
            overlay = 'linear-gradient(90deg,rgba(9,18,30,0.82) 0%,rgba(9,18,30,0.55) 45%,rgba(9,18,30,0.25) 100%)';
          } else if(el.classList.contains('tile-bg')){
            overlay = 'linear-gradient(180deg,rgba(9,18,30,0.15) 0%,rgba(9,18,30,0.70) 100%)';
          } else if(el.classList.contains('page-hdr')){
            overlay = 'linear-gradient(rgba(5,12,22,0.72),rgba(5,12,22,0.72))';
          }
        }
        el.style.backgroundImage = overlay
          ? overlay + ',url(' + window.NP_ASSETS[k] + ')'
          : 'url(' + window.NP_ASSETS[k] + ')';
        el.style.backgroundSize = 'cover';
        el.style.backgroundPosition = 'center';
      }
    });
  }
  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', applyAssets);
  } else {
    applyAssets();
  }
})();
