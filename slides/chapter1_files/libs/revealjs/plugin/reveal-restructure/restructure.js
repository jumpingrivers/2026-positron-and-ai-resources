function wrapAllSlides(slidesContainer, config) {
  if (!slidesContainer) { return; }

  const parent = slidesContainer.parentNode;
  const menuButton = parent.querySelector('.slide-menu-button');

  const slidesWrapper = document.createElement('div');
  const slidesWrapperMid = document.createElement('div');
  const slidesWrapperInner = document.createElement('div');
  
  slidesWrapper.classList.add('jr-slides-wrapper', 'jr-slides-wrapper-outer');
  slidesWrapperMid.classList.add('jr-slides-wrapper', 'jr-slides-wrapper-mid');
  slidesWrapperInner.classList.add('jr-slides-wrapper', 'jr-slides-wrapper-inner');
  
  slidesContainer.parentNode.insertBefore(slidesWrapper, slidesContainer);
  slidesWrapper.appendChild(slidesWrapperMid);
  slidesWrapperMid.appendChild(slidesWrapperInner);
  slidesWrapperInner.appendChild(slidesContainer);

  if (!menuButton) { return; }
  
  const slidesNav = document.createElement('nav');
  slidesWrapperInner.append(slidesNav);
  slidesNav.appendChild(menuButton);
  menuButton.classList.add('jr-menu-button');
  menuButton.setAttribute('data-pos', config.menuPosition);
  const icon = menuButton.querySelector('i');
  menuButton.textContent = '';
  const button = document.createElement('button')
  button.appendChild(icon);
  menuButton.appendChild(button);
} 


function restructureSlides(slides) {
  slides.forEach(function(slide, index) {
    slide.classList.add('jr-slide');
    slide.setAttribute('data-slide-number', index + 1);
    if (slide.getAttribute('id') === 'title-slide') {
      slide.classList.add('jr-title-slide');
      slide.classList.add('jr-main-title-slide');
    }
    else if (slide.classList.contains('title-slide')) {
      slide.classList.add('jr-title-slide');
    }
    else {
      slide.classList.add('jr-regular-slide');
    }

    const children = Array.from(slide.childNodes);
  
    const slideHeader = document.createElement('header');
    const contentWrapperOuter = document.createElement('div');
    const contentWrapperMid = document.createElement('div');
    const contentWrapperInner = document.createElement('div');
    const slideFooter = document.createElement('footer');
    slideFooter.classList.add('jr-footer');
  
    contentWrapperOuter.classList.add('jr-content-wrapper', 'jr-content-wrapper-outer');
    contentWrapperMid.classList.add('jr-content-wrapper', 'jr-content-wrapper-mid');
    contentWrapperInner.classList.add('jr-content-wrapper', 'jr-content-wrapper-inner');
    contentWrapperOuter.appendChild(contentWrapperMid);
    contentWrapperMid.appendChild(contentWrapperInner);
      
    if (!children.length) { slide.appendChild(contentWrapperOuter); }
    else {
      slide.insertBefore(contentWrapperOuter, children[0]);
      children.forEach(c => contentWrapperInner.appendChild(c));
    }
    slide.insertBefore(slideHeader, contentWrapperOuter);
    slide.appendChild(slideFooter);
  });
}


function initResizeHandling() {
  const getProp = function(el, prop) {
    return getComputedStyle(el).getPropertyValue(`--${prop}`);
  }

  function resize() {
    const mid = document.querySelector('.jr-slides-wrapper-mid');
    const bounds = mid.getBoundingClientRect();
    const actualWidth = bounds.width;
    const actualHeight = bounds.height;
    const actualAspect = actualWidth / actualHeight;

    const inner = document.querySelector('.jr-slides-wrapper-inner');
    const targetWidth = parseFloat(getProp(inner, 'jr-target-width'));
    const targetHeight = parseFloat(getProp(inner, 'jr-target-height'));
    const targetAspect = targetWidth / targetHeight;
   
    const ratioRatio = actualAspect / targetAspect;
    const scaleFactor = ratioRatio >= 1 ? actualHeight / targetHeight : actualWidth / targetWidth;
    
    mid.style.setProperty('--jr-scale-factor', scaleFactor);    
  }
  
  resize();
  window.addEventListener('resize', resize);

  const customEvent = new Event('revealready');
  document.dispatchEvent(customEvent);
}


window.RevealRestructure = function () {
  return {
    id: 'RevealRestructure',
    init: function (deck) {
      const main = function() {
        const config = deck.getConfig().restructure;
        // Reveal adds a print-pdf class to a print-pdf page,
        // but this doesn't seem to happen until after it decalres
        // itself ready(!) so we instead use the url search params
        // to work out whether we are on the print-pdf page
        const searchParams = new URLSearchParams(window.location.search);
        const isPdfPage = searchParams.has('print-pdf');

        const slides = Array.from(deck.getSlides());
  
        const slidesContainer = slides[0].closest('.slides');
        slidesContainer.classList.add('jr-slides-container');
        if (!isPdfPage) { wrapAllSlides(slidesContainer, config); }
  
        restructureSlides(slides);
        
        if (!isPdfPage) { initResizeHandling(); }
      }

      Reveal.isReady() ? main() : Reveal.on('ready', main);
    }
  };
};
