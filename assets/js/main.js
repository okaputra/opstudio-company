/**
* Template Name: Arsha - v4.3.0
* Template URL: https://bootstrapmade.com/arsha-free-bootstrap-html-template-corporate/
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/
(function() {
  "use strict";

  /**
   * Easy selector helper function
   */
  const select = (el, all = false) => {
    el = el.trim()
    if (all) {
      return [...document.querySelectorAll(el)]
    } else {
      return document.querySelector(el)
    }
  }

  /**
   * Easy event listener function
   */
  const on = (type, el, listener, all = false) => {
    let selectEl = select(el, all)
    if (selectEl) {
      if (all) {
        selectEl.forEach(e => e.addEventListener(type, listener))
      } else {
        selectEl.addEventListener(type, listener)
      }
    }
  }

  /**
   * Easy on scroll event listener 
   */
  const onscroll = (el, listener) => {
    el.addEventListener('scroll', listener)
  }

  /**
   * Navbar links active state on scroll
   */
  let navbarlinks = select('#navbar .scrollto', true)
  const navbarlinksActive = () => {
    let position = window.scrollY + 200
    navbarlinks.forEach(navbarlink => {
      if (!navbarlink.hash) return
      let section = select(navbarlink.hash)
      if (!section) return
      if (position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)) {
        navbarlink.classList.add('active')
      } else {
        navbarlink.classList.remove('active')
      }
    })
  }
  window.addEventListener('load', navbarlinksActive)
  onscroll(document, navbarlinksActive)

  /**
   * Scrolls to an element with header offset
   */
  const scrollto = (el) => {
    let header = select('#header')
    let offset = header.offsetHeight

    let elementPos = select(el).offsetTop
    window.scrollTo({
      top: elementPos - offset,
      behavior: 'smooth'
    })
  }

  /**
   * Toggle .header-scrolled class to #header when page is scrolled
   */
  let selectHeader = select('#header')
  if (selectHeader) {
    const headerScrolled = () => {
      if (window.scrollY > 100) {
        selectHeader.classList.add('header-scrolled')
      } else {
        selectHeader.classList.remove('header-scrolled')
      }
    }
    window.addEventListener('load', headerScrolled)
    onscroll(document, headerScrolled)
  }

  /**
   * Scroll progress bar
   */
  let scrollProgress = select('#scroll-progress')
  if (scrollProgress) {
    const updateScrollProgress = () => {
      let docHeight = document.documentElement.scrollHeight - window.innerHeight
      let progress = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0
      scrollProgress.style.width = Math.min(100, Math.max(0, progress)) + '%'
    }
    window.addEventListener('load', updateScrollProgress)
    window.addEventListener('resize', updateScrollProgress)
    onscroll(document, updateScrollProgress)
  }

  /**
   * Back to top button
   */
  let backtotop = select('.back-to-top')
  if (backtotop) {
    const toggleBacktotop = () => {
      if (window.scrollY > 100) {
        backtotop.classList.add('active')
      } else {
        backtotop.classList.remove('active')
      }
    }
    window.addEventListener('load', toggleBacktotop)
    onscroll(document, toggleBacktotop)
  }

  /**
   * Mobile nav toggle
   */
  on('click', '.mobile-nav-toggle', function(e) {
    select('#navbar').classList.toggle('navbar-mobile')
    this.classList.toggle('bi-list')
    this.classList.toggle('bi-x')
  })

  /**
   * Mobile nav dropdowns activate
   */
  on('click', '.navbar .dropdown > a', function(e) {
    if (select('#navbar').classList.contains('navbar-mobile')) {
      e.preventDefault()
      this.nextElementSibling.classList.toggle('dropdown-active')
    }
  }, true)

  /**
   * Scrool with ofset on links with a class name .scrollto
   */
  on('click', '.scrollto', function(e) {
    if (select(this.hash)) {
      e.preventDefault()

      let navbar = select('#navbar')
      if (navbar.classList.contains('navbar-mobile')) {
        navbar.classList.remove('navbar-mobile')
        let navbarToggle = select('.mobile-nav-toggle')
        navbarToggle.classList.toggle('bi-list')
        navbarToggle.classList.toggle('bi-x')
      }
      scrollto(this.hash)
    }
  }, true)

  /**
   * Scroll with ofset on page load with hash links in the url
   */
  window.addEventListener('load', () => {
    if (window.location.hash) {
      if (select(window.location.hash)) {
        scrollto(window.location.hash)
      }
    }
  });

  /**
   * Preloader
   */
  let preloader = select('#preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.remove()
    });
  }

  /**
   * Initiate  glightbox 
   */
  const glightbox = GLightbox({
    selector: '.glightbox'
  });

  /**
   * Skills animation
   */
  let skilsContent = select('.skills-content');
  if (skilsContent) {
    new Waypoint({
      element: skilsContent,
      offset: '80%',
      handler: function(direction) {
        let progress = select('.progress .progress-bar', true);
        progress.forEach((el) => {
          el.style.width = el.getAttribute('aria-valuenow') + '%'
        });
      }
    })
  }

  /**
   * Porfolio isotope and filter
   */
  window.addEventListener('load', () => {
    let portfolioContainer = select('.portfolio-container');
    if (portfolioContainer) {
      let portfolioIsotope = new Isotope(portfolioContainer, {
        itemSelector: '.portfolio-item'
      });

      let portfolioFilters = select('#portfolio-flters li', true);

      on('click', '#portfolio-flters li', function(e) {
        e.preventDefault();
        portfolioFilters.forEach(function(el) {
          el.classList.remove('filter-active');
        });
        this.classList.add('filter-active');

        portfolioIsotope.arrange({
          filter: this.getAttribute('data-filter')
        });
        portfolioIsotope.on('arrangeComplete', function() {
          AOS.refresh()
        });
      }, true);
    }

  });

  /**
   * Initiate portfolio lightbox 
   */
  const portfolioLightbox = GLightbox({
    selector: '.portfolio-lightbox'
  });

  /**
   * Open portfolio lightbox when clicking anywhere on a portfolio card
   */
  on('click', '.portfolio-item', function(e) {
    if (e.target.closest('.portfolio-lightbox')) return
    let items = select('.portfolio-item', true)
    let index = items.indexOf(this)
    if (index > -1 && portfolioLightbox) {
      e.preventDefault()
      portfolioLightbox.openAt(index)
    }
  }, true);

  /**
   * Portfolio spotlight showcase
   */
  const showcase = select('#portfolio-showcase')
  if (showcase) {
    const sourceItems = select('.portfolio-source .portfolio-item', true)
    const slides = sourceItems.map(item => {
      const img = item.querySelector('img')
      const title = item.querySelector('.portfolio-info h4')
      const tag = item.querySelector('.portfolio-info p')
      return {
        src: img ? img.getAttribute('src') : '',
        title: title ? title.textContent.trim() : '',
        tag: tag ? tag.textContent.trim() : 'Web'
      }
    })

    if (slides.length) {
      const showcaseImg = select('#showcase-img')
      const showcaseTitle = select('#showcase-title')
      const showcaseTag = select('#showcase-tag')
      const showcaseCount = select('#showcase-count')
      const showcaseRail = select('#showcase-rail')
      const showcasePrev = select('#showcase-prev')
      const showcaseNext = select('#showcase-next')
      const showcaseOpen = select('#showcase-open')
      const showcaseMedia = select('#showcase-media')
      const showcaseStage = select('#showcase-stage')
      const showcaseProgress = select('#showcase-progress-bar')
      const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const desktopQuery = window.matchMedia ? window.matchMedia('(min-width: 992px)') : null
      const isDesktop = () => !desktopQuery || desktopQuery.matches
      const autoplayMs = 5500
      let current = 0
      let timer = null
      let changeTimer = null

      const pad = n => (n < 10 ? '0' + n : '' + n)

      // Build thumbnail rail
      const thumbs = slides.map((slide, i) => {
        const btn = document.createElement('button')
        btn.type = 'button'
        btn.className = 'showcase-thumb'
        btn.setAttribute('aria-label', 'Tampilkan ' + slide.title)
        const thumbImg = document.createElement('img')
        thumbImg.src = slide.src
        thumbImg.alt = slide.title
        thumbImg.loading = 'lazy'
        btn.appendChild(thumbImg)
        btn.addEventListener('click', () => goTo(i))
        if (showcaseRail) showcaseRail.appendChild(btn)
        return btn
      })

      const applySlide = index => {
        const slide = slides[index]
        if (showcaseImg) {
          showcaseImg.src = slide.src
          showcaseImg.alt = slide.title
        }
        if (showcaseTitle) showcaseTitle.textContent = slide.title
        if (showcaseTag) showcaseTag.textContent = slide.tag
        if (showcaseCount) showcaseCount.textContent = pad(index + 1) + ' / ' + pad(slides.length)
        thumbs.forEach((t, i) => t.classList.toggle('is-active', i === index))
        if (showcaseMedia) showcaseMedia.classList.remove('is-changing')
      }

      const render = (index, animate) => {
        if (animate && !reduceMotion) {
          if (showcaseMedia) showcaseMedia.classList.add('is-changing')
          clearTimeout(changeTimer)
          changeTimer = setTimeout(() => applySlide(index), 280)
        } else {
          applySlide(index)
        }
        const activeThumb = thumbs[index]
        if (animate && activeThumb && showcaseRail) {
          const targetLeft = activeThumb.offsetLeft - (showcaseRail.clientWidth - activeThumb.clientWidth) / 2
          showcaseRail.scrollTo({
            left: Math.max(0, targetLeft),
            behavior: reduceMotion ? 'auto' : 'smooth'
          })
        }
      }

      const startProgress = () => {
        if (!showcaseProgress) return
        showcaseProgress.style.animation = 'none'
        void showcaseProgress.offsetWidth
        showcaseProgress.style.animation = ''
      }

      const stopAutoplay = () => {
        if (timer) {
          clearInterval(timer)
          timer = null
        }
      }

      const startAutoplay = () => {
        stopAutoplay()
        if (reduceMotion || !isDesktop()) return
        startProgress()
        timer = setInterval(() => {
          current = (current + 1) % slides.length
          render(current, true)
          startProgress()
        }, autoplayMs)
      }

      const goTo = index => {
        current = (index + slides.length) % slides.length
        render(current, true)
        startAutoplay()
      }

      if (showcasePrev) showcasePrev.addEventListener('click', () => goTo(current - 1))
      if (showcaseNext) showcaseNext.addEventListener('click', () => goTo(current + 1))

      const openActive = () => {
        if (portfolioLightbox) portfolioLightbox.openAt(current)
      }
      if (showcaseOpen) showcaseOpen.addEventListener('click', openActive)
      if (showcaseImg) showcaseImg.addEventListener('click', openActive)

      showcase.addEventListener('mouseenter', stopAutoplay)
      showcase.addEventListener('mouseleave', startAutoplay)
      showcase.addEventListener('focusin', stopAutoplay)
      showcase.addEventListener('focusout', startAutoplay)
      showcase.addEventListener('keydown', e => {
        if (e.key === 'ArrowLeft') {
          e.preventDefault()
          goTo(current - 1)
        } else if (e.key === 'ArrowRight') {
          e.preventDefault()
          goTo(current + 1)
        }
      })

      // Pointer spotlight + 3D tilt
      if (showcaseStage && !reduceMotion) {
        showcaseStage.addEventListener('mousemove', e => {
          const rect = showcaseStage.getBoundingClientRect()
          const x = (e.clientX - rect.left) / rect.width
          const y = (e.clientY - rect.top) / rect.height
          showcaseStage.style.setProperty('--mx', (x * 100).toFixed(1) + '%')
          showcaseStage.style.setProperty('--my', (y * 100).toFixed(1) + '%')
          showcaseStage.style.setProperty('--ry', ((x - 0.5) * 8).toFixed(2) + 'deg')
          showcaseStage.style.setProperty('--rx', ((0.5 - y) * 6).toFixed(2) + 'deg')
        })
        showcaseStage.addEventListener('mouseleave', () => {
          showcaseStage.style.setProperty('--ry', '0deg')
          showcaseStage.style.setProperty('--rx', '0deg')
        })
      }

      render(0, false)
      startAutoplay()

      if (desktopQuery) {
        const onBreakpointChange = () => {
          if (isDesktop()) {
            startAutoplay()
          } else {
            stopAutoplay()
          }
        }
        if (desktopQuery.addEventListener) {
          desktopQuery.addEventListener('change', onBreakpointChange)
        } else if (desktopQuery.addListener) {
          desktopQuery.addListener(onBreakpointChange)
        }
      }
    }
  }

  /**
   * Portfolio details slider
   */
  new Swiper('.portfolio-details-slider', {
    speed: 400,
    loop: true,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false
    },
    pagination: {
      el: '.swiper-pagination',
      type: 'bullets',
      clickable: true
    }
  });

  /**
   * Animation on scroll
   */
  window.addEventListener('load', () => {
    AOS.init({
      duration: 1000,
      easing: "ease-in-out",
      once: true,
      mirror: false
    });
  });

})()