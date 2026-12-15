(() => {
  'use strict';

  const PHONE_WA = '919849361040';
  const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  const SAVE_DATA = Boolean(conn && (conn.saveData || conn.effectiveType === '2g' || conn.effectiveType === 'slow-2g'));

  const CHAPTERS = {
    royal: {
      code: 'Royal Dhoti & Pancha',
      headline: 'Silk dhoti & kurta sets',
      editorial: 'Raw-silk kurtas, temple-border panchas, and gold zari stoles made for morning weddings, pellikoduku ceremonies, and temple visits.'
    },
    sherwani: {
      code: 'The Wedding Studio',
      headline: 'Embroidered sherwanis & achkans',
      editorial: 'Mirror-work achkans, heavy embroidered coats, and matching groom and groomsmen outfits made for wedding celebrations.'
    },
    indowestern: {
      code: 'Modern Party Wear',
      headline: 'Indo-Western & Jodhpuri bandhgalas',
      editorial: 'Smart Jodhpuris, beaded black bandhgalas, and printed open coats made for sangeet nights and cocktail parties.'
    },
    suits: {
      code: 'Suits & Tuxedos',
      headline: '5-piece suits & velvet tuxedos',
      editorial: 'Velvet lapel tuxedos and smart formal bandhgala suits made for receptions and evening functions.'
    },
    kurta: {
      code: 'The Design Studio',
      headline: 'Festive kurtas & Nehru jackets',
      editorial: 'Bright red zari kurtas, printed festive styles, and Banarasi waistcoats for haldi, mehendi, and family occasions.'
    }
  };

  const LOOKS = [
    // 1. Royal Dhoti (7)
    {
      id: 'royal-pearl-dhoti',
      src: 'assets/lookbook/royal-pearl-dhoti.webp',
      cat: 'royal',
      catLabel: 'Royal Dhoti',
      title: 'Ivory Pearl-Layered Dhoti Set',
      sub: 'Muhurtham cream silk · Gold zari stole',
      desc: 'Classic South Indian groom wear in bright ivory raw silk with fine embroidery, paired with a gold-border dhoti and pearl necklace.'
    },
    {
      id: 'royal-zari-stole-dhoti',
      src: 'assets/lookbook/royal-zari-stole-dhoti.webp',
      cat: 'royal',
      catLabel: 'Royal Dhoti',
      title: 'Brocade Kanduva & Pancha Set',
      sub: 'Gold tissue border · Wedding essential',
      desc: 'Cream silk kurta paired with a traditional pleated pancha and wide gold-border stole for temple weddings and morning ceremonies.'
    },
    {
      id: 'royal-antique-gold-dhoti',
      src: 'assets/lookbook/royal-antique-gold-dhoti.webp',
      cat: 'royal',
      catLabel: 'Royal Dhoti',
      title: 'Antique Gold Silk Dhoti Set',
      sub: 'Woven gold fabric · Traditional drape',
      desc: 'Bright antique-gold silk kurta and matching dhoti finished with fine woven texture and matching stole.'
    },
    {
      id: 'royal-tissue-kurta-dhoti',
      src: 'assets/lookbook/royal-tissue-kurta-dhoti.webp',
      cat: 'royal',
      catLabel: 'Royal Dhoti',
      title: 'Cream Embroidered Silk Dhoti',
      sub: 'Mandarin collar · Floral chest detail',
      desc: 'Refined cream festive kurta featuring delicate tonal neckline embroidery and soft gold-edged drape for pellikoduku rituals.'
    },
    {
      id: 'royal-kanduva-dhoti',
      src: 'assets/lookbook/royal-kanduva-dhoti.webp',
      cat: 'royal',
      catLabel: 'Royal Dhoti',
      title: 'Traditional Temple-Border Pancha Set',
      sub: 'Handloom aesthetic · Festive classic',
      desc: 'Crisp off-white kurta complemented by a golden temple-border pancha and draped shoulder kanduva.'
    },
    {
      id: 'royal-champagne-bandhgala-dhoti',
      src: 'assets/lookbook/royal-champagne-bandhgala-dhoti.webp',
      cat: 'royal',
      catLabel: 'Royal Dhoti',
      title: 'Champagne Silk Jacket & Dhoti',
      sub: 'Layered wedding coat · Zari embroidery',
      desc: 'Champagne open jacket layered over an embroidered kurta and pleated dhoti for a grand wedding look.'
    },
    {
      id: 'royal-crimson-uttariyam',
      src: 'assets/lookbook/royal-crimson-uttariyam.webp',
      cat: 'royal',
      catLabel: 'Royal Dhoti',
      title: 'Red-Border Gold Silk Dhoti Set',
      sub: 'Ivory & red gold trim · Traditional groom',
      desc: 'Classic ivory silk set with red and gold borders made for traditional coastal Andhra weddings.'
    },

    // 2. Sherwanis (8)
    {
      id: 'sherwani-champagne-mirror',
      src: 'assets/lookbook/sherwani-champagne-mirror.webp',
      cat: 'sherwani',
      catLabel: 'Sherwani',
      title: 'Champagne Mirror-Work Achkan',
      sub: 'Asymmetric lapel · Hand-embroidered heritage',
      desc: 'Statement champagne-gold jacket tailored with intricate mirror and resham work along the collar, placket, and sleeves.'
    },
    {
      id: 'sherwani-antique-brocade',
      src: 'assets/lookbook/sherwani-antique-brocade.webp',
      cat: 'sherwani',
      catLabel: 'Sherwani',
      title: 'Antique Gold Zardozi Bandhgala Coat',
      sub: 'Brass crest buttons · Tailored trousers',
      desc: 'Heavy-textured antique beige sherwani coat featuring ornate floral embroidery and heritage metal buttons over crisp ivory trousers.'
    },
    {
      id: 'sherwani-espresso-floral',
      src: 'assets/lookbook/sherwani-espresso-floral.webp',
      cat: 'sherwani',
      catLabel: 'Sherwani',
      title: 'Espresso Botanical Threadwork Jacket',
      sub: 'Open sherwani · Textured striped kurta',
      desc: 'Deep espresso brown jacket richly detailed with ivory botanical embroidery layered over a tonal striped inner kurta.'
    },
    {
      id: 'sherwani-plum-botanical',
      src: 'assets/lookbook/sherwani-plum-botanical.webp',
      cat: 'sherwani',
      catLabel: 'Sherwani',
      title: 'Deep Wine Botanical Sherwani',
      sub: 'All-over thread & sequin motif · Reception',
      desc: 'Rich plum-wine tailored sherwani finished with fine multi-tone floral embroidery and sleek matching trousers.'
    },
    {
      id: 'sherwani-duo-plum-sage',
      src: 'assets/lookbook/sherwani-duo-plum-sage.webp',
      cat: 'sherwani',
      catLabel: 'Sherwani',
      title: 'Groom & Best-Man Matching Pair',
      sub: 'Plum & sage embroidered jackets',
      desc: 'Matching brothers and groomsmen outfits in deep plum and light green embroidered Indo-Western jackets.'
    },
    {
      id: 'sherwani-duo-teal-charcoal',
      src: 'assets/lookbook/sherwani-duo-teal-charcoal.webp',
      cat: 'sherwani',
      catLabel: 'Sherwani',
      title: 'Teal & Dark Grey Matching Jackets',
      sub: 'Neat shoulder embroidery · Sangeet & Party',
      desc: 'Smart modern bandhgala jackets in dark teal and charcoal grey with clean shoulder embroidery.'
    },
    {
      id: 'sherwani-ivory-chikankari',
      src: 'assets/lookbook/sherwani-ivory-chikankari.webp',
      cat: 'sherwani',
      catLabel: 'Sherwani',
      title: 'Ivory Chikankari Wedding Sherwani',
      sub: 'Full-length groom wear · Fine sequin work',
      desc: 'All-ivory wedding sherwani with rich floral and geometric threadwork for morning or evening weddings.'
    },
    {
      id: 'sherwani-ivory-crimson-floral',
      src: 'assets/lookbook/sherwani-ivory-crimson-floral.webp',
      cat: 'sherwani',
      catLabel: 'Sherwani',
      title: 'Ivory & Crimson Resham Jacket',
      sub: 'Contrasting shoulder vine · Sangeet classic',
      desc: 'Crisp cream Indo-western jacket punctuated with bold crimson floral threadwork for standout celebratory contrast.'
    },

    // 3. Indo-Western & Bandhgalas (5)
    {
      id: 'metro-noir-crystal-bandhgala',
      src: 'assets/lookbook/metro-noir-crystal-bandhgala.webp',
      cat: 'indowestern',
      catLabel: 'Indo-Western & Bandhgala',
      title: 'Black Crystal Shoulder Bandhgala',
      sub: 'Party wear · Jet black tailored suit',
      desc: 'Smart jet-black bandhgala suit accented with hand-placed dark beadwork across the shoulder for evening receptions.'
    },
    {
      id: 'metro-bronze-asym-jacket',
      src: 'assets/lookbook/metro-bronze-asym-jacket.webp',
      cat: 'indowestern',
      catLabel: 'Indo-Western & Bandhgala',
      title: 'Brown Metallic Threadwork Jacket',
      sub: 'Party wear · Waistcoat & trousers',
      desc: 'Warm bronze-brown structured jacket paired with a patterned waistcoat and neat trousers.'
    },
    {
      id: 'metro-gold-brocade-bandhgala',
      src: 'assets/lookbook/metro-gold-brocade-bandhgala.webp',
      cat: 'indowestern',
      catLabel: 'Indo-Western & Bandhgala',
      title: 'Gold Brocade Jodhpuri Coat',
      sub: 'Party wear · Classic Jodhpuri cut',
      desc: 'Rich champagne-gold embroidered bandhgala matched with fawn tailored pants for wedding receptions.'
    },
    {
      id: 'metro-noir-gold-botanical',
      src: 'assets/lookbook/metro-noir-gold-botanical.webp',
      cat: 'indowestern',
      catLabel: 'Indo-Western & Bandhgala',
      title: 'Black & Gold Floral Open Coat',
      sub: 'Party wear · Reception & sangeet jacket',
      desc: 'Black and gold floral open jacket styled with cream pants for sangeet nights and parties.'
    },
    {
      id: 'metro-plum-jodhpuri',
      src: 'assets/lookbook/metro-plum-jodhpuri.webp',
      cat: 'indowestern',
      catLabel: 'Indo-Western & Bandhgala',
      title: 'Deep Plum Jodhpuri Bandhgala',
      sub: 'Party wear · Gold pocket square',
      desc: 'Cleanly stitched deep plum Jodhpuri jacket with light collar embroidery and a gold silk pocket square.'
    },

    // 4. Suits & Tuxedos (2)
    {
      id: 'tux-midnight-velvet',
      src: 'assets/lookbook/tux-midnight-velvet.webp',
      cat: 'suits',
      catLabel: 'Suits & Tuxedos',
      title: 'Midnight Navy Velvet 3-Piece Tuxedo',
      sub: 'Shawl lapel embroidery · Satin bow tie',
      desc: 'Plush midnight-blue velvet tuxedo featuring tonal embroidered lapel, tailored waistcoat, and crisp pleated tuxedo shirt.'
    },
    {
      id: 'suit-lilac-bandhgala',
      src: 'assets/lookbook/suit-lilac-bandhgala.webp',
      cat: 'suits',
      catLabel: 'Suits & Tuxedos',
      title: 'Dusty Lilac Motif Bandhgala Suit',
      sub: 'Asymmetric cut · Modern formal wear',
      desc: 'Contemporary muted lilac tailored bandhgala with delicate chest motif embroidery and matching trousers.'
    },

    // 5. Festive Kurtas (9)
    {
      id: 'kurta-crimson-zari',
      src: 'assets/lookbook/kurta-crimson-zari.webp',
      cat: 'kurta',
      catLabel: 'Festive Kurta',
      title: 'Ishwar Signature Crimson Kurta',
      sub: 'Silver-gold hem embroidery · White churidar',
      desc: 'Vibrant festive crimson kurta adorned with fine metallic botanical borders along the hem and collar.'
    },
    {
      id: 'kurta-ruby-celebration',
      src: 'assets/lookbook/kurta-ruby-celebration.webp',
      cat: 'kurta',
      catLabel: 'Festive Kurta',
      title: 'Royal Ruby Tone-on-Tone Kurta Set',
      sub: 'Matching straight pants · Zari placket',
      desc: 'Monochrome deep ruby kurta and trouser set illuminated with delicate gold floral embroidery at the hem.'
    },
    {
      id: 'kurta-emerald-peacock',
      src: 'assets/lookbook/kurta-emerald-peacock.webp',
      cat: 'kurta',
      catLabel: 'Festive Kurta',
      title: 'Emerald Peacock-Motif Festive Kurta',
      sub: 'Jewel teal silk · Silver thread hem',
      desc: 'Rich peacock-emerald kurta accented with shimmering floral and paisley embroidery paired with ivory trousers.'
    },
    {
      id: 'kurta-rose-silk-dhoti',
      src: 'assets/lookbook/kurta-rose-silk-dhoti.webp',
      cat: 'kurta',
      catLabel: 'Festive Kurta',
      title: 'Rose-Gold Raw Silk Kurta & Dhoti',
      sub: 'Candlelit festive edit · Matching stole',
      desc: 'Soft blush-rose silk kurta with intricate front yoke embroidery and draped satin-sheen dhoti pants.'
    },
    {
      id: 'kurta-mauve-zari',
      src: 'assets/lookbook/kurta-mauve-zari.webp',
      cat: 'kurta',
      catLabel: 'Festive Kurta',
      title: 'Dusty Mauve Zari-Border Kurta',
      sub: 'Daytime haldi & pooja edit',
      desc: 'Warm muted mauve textured kurta featuring golden forest-inspired hem embroidery and gold Mandarin collar.'
    },
    {
      id: 'kurta-banarasi-jacket',
      src: 'assets/lookbook/kurta-banarasi-jacket.webp',
      cat: 'kurta',
      catLabel: 'Festive Kurta',
      title: 'Patchwork Banarasi Nehru Jacket',
      sub: 'Brocade waistcoat · White kurta set',
      desc: 'Vibrant multi-panel Banarasi heritage motif waistcoat layered over a crisp ivory kurta-pyjama.'
    },
    {
      id: 'kurta-amber-suede',
      src: 'assets/lookbook/kurta-amber-suede.webp',
      cat: 'kurta',
      catLabel: 'Festive Kurta',
      title: 'Amber Velvet-Finish Embroidered Kurta',
      sub: 'Zip placket · Multicolour floral hem',
      desc: 'Warm ochre-amber festive kurta with subtle sheen and playful multicolour botanical embroidery along the lower border.'
    },
    {
      id: 'kurta-sage-floral-modi',
      src: 'assets/lookbook/kurta-sage-floral-modi.webp',
      cat: 'kurta',
      catLabel: 'Festive Kurta',
      title: 'Sage Silk Kurta & Pastel Modi Jacket',
      sub: 'Mehendi & daytime garden celebrations',
      desc: 'Refreshing mint-sage kurta set paired with an ivory floral embroidered Nehru jacket.'
    },
    {
      id: 'kurta-pichwai-festive',
      src: 'assets/lookbook/kurta-pichwai-festive.webp',
      cat: 'kurta',
      catLabel: 'Festive Kurta',
      title: 'Rajasthani Heritage Motif Kurta',
      sub: 'Festive crimson & gold print · Mustard pants',
      desc: 'Storybook crimson festive kurta inspired by traditional miniature heritage motifs, paired with mustard trousers.'
    }
  ];

  const RUNWAY_PICKS = [
    'royal-pearl-dhoti',
    'sherwani-champagne-mirror',
    'metro-noir-crystal-bandhgala',
    'tux-midnight-velvet',
    'kurta-crimson-zari',
    'sherwani-duo-plum-sage',
    'metro-gold-brocade-bandhgala'
  ];

  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function buildWaUrl(item) {
    const msg = `Hi Ishwar NX Vijayawada, I saw "${item.title}" (${item.catLabel}) on your website and would like to enquire.`;
    return `https://wa.me/${PHONE_WA}?text=${encodeURIComponent(msg)}`;
  }

  function hydrateSkeletons(root = document) {
    root.querySelectorAll('.media-skeleton img').forEach((img) => {
      const box = img.closest('.media-skeleton');
      if (!box) return;
      const done = () => box.classList.add('is-loaded');
      if (img.complete && img.naturalWidth > 0) done();
      else {
        img.addEventListener('load', done, { once: true });
        img.addEventListener('error', done, { once: true });
      }
    });
  }

  function updateLiveStoreHours() {
    const el = document.getElementById('live-status-text');
    if (!el) return;

    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Kolkata',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).formatToParts(new Date());

    const map = {};
    for (const p of parts) map[p.type] = p.value;
    const day = map.weekday;
    const mins = parseInt(map.hour, 10) * 60 + parseInt(map.minute, 10);
    const openMins = 10 * 60 + 30;
    const closeMins = day === 'Mon' ? 21 * 60 : 21 * 60 + 30;
    const closeLabel = day === 'Mon' ? '9:00 PM' : '9:30 PM';

    if (mins >= openMins && mins < closeMins) {
      el.textContent = `Besant Road, Vijayawada · Open now until ${closeLabel}`;
    } else {
      el.textContent = `Besant Road, Vijayawada · Opens at 10:30 AM`;
    }
  }

  function initScrollSpyAndReveals() {
    const navLinks = Array.from(document.querySelectorAll('#main-nav a[data-section]'));
    if ('IntersectionObserver' in window && navLinks.length) {
      const spy = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          navLinks.forEach((link) => {
            const active = link.dataset.section === id;
            link.classList.toggle('is-active', active);
            if (active) link.setAttribute('aria-current', 'page');
            else link.removeAttribute('aria-current');
          });
        });
      }, { rootMargin: '-35% 0px -55% 0px' });

      navLinks.forEach((a) => {
        const sec = document.getElementById(a.dataset.section);
        if (sec) spy.observe(sec);
      });
    }

    if (!REDUCED_MOTION && 'IntersectionObserver' in window) {
      const items = document.querySelectorAll('.reveal-item');
      items.forEach((el) => el.classList.add('is-waiting'));
      const rev = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('is-waiting');
            rev.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08 });
      items.forEach((el) => rev.observe(el));
    }
  }

  function initVideoOptimization() {
    const videos = Array.from(document.querySelectorAll('video[data-autoplay="true"]'));

    if (SAVE_DATA) {
      videos.forEach((v) => {
        v.removeAttribute('autoplay');
        v.preload = 'none';
        v.pause();
      });
    } else if ('IntersectionObserver' in window) {
      const vidObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          const vid = entry.target;
          if (vid.dataset.userPaused === 'true') return;
          if (entry.isIntersecting) vid.play().catch(() => {});
          else vid.pause();
        });
      }, { threshold: 0.15 });
      videos.forEach((v) => vidObserver.observe(v));
    }

    const heroVideo = document.getElementById('hero-video');
    const toggleBtn = document.getElementById('hero-video-toggle');
    const soundBtn = document.getElementById('hero-sound-toggle');

    if (heroVideo && toggleBtn) {
      const pauseIcon = toggleBtn.querySelector('.icon-pause');
      const playIcon = toggleBtn.querySelector('.icon-play');
      toggleBtn.addEventListener('click', () => {
        if (heroVideo.paused) {
          heroVideo.dataset.userPaused = 'false';
          heroVideo.play().catch(() => {});
          pauseIcon.hidden = false;
          playIcon.hidden = true;
          toggleBtn.setAttribute('aria-label', 'Pause store video');
        } else {
          heroVideo.dataset.userPaused = 'true';
          heroVideo.pause();
          pauseIcon.hidden = true;
          playIcon.hidden = false;
          toggleBtn.setAttribute('aria-label', 'Play store video');
        }
      });
    }

    if (heroVideo && soundBtn) {
      const mutedIcon = soundBtn.querySelector('.icon-muted');
      const unmutedIcon = soundBtn.querySelector('.icon-unmuted');
      soundBtn.addEventListener('click', () => {
        heroVideo.muted = !heroVideo.muted;
        mutedIcon.hidden = !heroVideo.muted;
        unmutedIcon.hidden = heroVideo.muted;
        soundBtn.setAttribute('aria-label', heroVideo.muted ? 'Unmute video' : 'Mute video');
      });
    }
  }

  function initHorizontalRunway(openLightbox) {
    const track = document.getElementById('horizontal-track');
    const viewport = document.getElementById('horizontal-viewport');
    const counter = document.getElementById('hz-counter');
    const prevBtn = document.getElementById('hz-prev');
    const nextBtn = document.getElementById('hz-next');
    if (!track || !viewport) return;

    const featured = RUNWAY_PICKS.map((id) => LOOKS.find((l) => l.id === id)).filter(Boolean);
    track.innerHTML = '';

    featured.forEach((item) => {
      const card = document.createElement('article');
      card.className = 'hz-card';
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `View ${item.title}`);
      card.innerHTML = `
        <div class="hz-img-box media-skeleton">
          <img src="${item.src}" alt="${item.title} — ${item.sub}" loading="eager" />
        </div>
        <div class="hz-card-body">
          <span>${item.catLabel}</span>
          <h3>${item.title}</h3>
          <p>${item.sub}</p>
        </div>
      `;
      card.addEventListener('click', () => openLightbox(item, featured));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(item, featured);
        }
      });
      track.appendChild(card);
    });

    hydrateSkeletons(track);
    if (counter) counter.textContent = `01 / ${pad2(featured.length)}`;

    let currentIdx = 0;
    viewport.addEventListener('scroll', () => {
      if (!counter) return;
      const maxScroll = Math.max(1, viewport.scrollWidth - viewport.clientWidth);
      const ratio = viewport.scrollLeft / maxScroll;
      currentIdx = Math.min(featured.length - 1, Math.max(0, Math.round(ratio * (featured.length - 1))));
      counter.textContent = `${pad2(currentIdx + 1)} / ${pad2(featured.length)}`;
    }, { passive: true });

    function step(delta) {
      currentIdx = (currentIdx + delta + featured.length) % featured.length;
      if (counter) counter.textContent = `${pad2(currentIdx + 1)} / ${pad2(featured.length)}`;
      const card = track.children[currentIdx];
      card?.scrollIntoView({ behavior: REDUCED_MOTION ? 'auto' : 'smooth', inline: 'center', block: 'nearest' });
    }

    prevBtn?.addEventListener('click', () => step(-1));
    nextBtn?.addEventListener('click', () => step(1));
  }

  function initLookbookChapters(openLightbox) {
    const spread = document.getElementById('chapter-spread');
    const tabs = document.getElementById('chapter-tabs');
    const searchInput = document.getElementById('lookbook-search');
    const searchClear = document.getElementById('search-clear');
    const searchStatus = document.getElementById('search-status');
    if (!spread || !tabs) return;

    let currentCat = 'royal';

    function buildLookCard(item, listContext) {
      const card = document.createElement('article');
      card.className = 'look-card';
      card.innerHTML = `
        <div class="look-card-media media-skeleton" role="button" tabindex="0" aria-label="View ${item.title}">
          <img src="${item.src}" alt="${item.title} — ${item.sub}" loading="lazy" />
        </div>
        <div class="look-card-body">
          <span>${item.catLabel}</span>
          <h3>${item.title}</h3>
          <p>${item.sub}</p>
          <div class="look-card-actions">
            <button type="button" class="card-link-btn">View photo</button>
            <a href="${buildWaUrl(item)}" target="_blank" rel="noopener noreferrer" class="card-wa-link">Ask on WhatsApp →</a>
          </div>
        </div>
      `;

      const mediaTrigger = card.querySelector('.look-card-media');
      const detailBtn = card.querySelector('.card-link-btn');
      const openFn = () => openLightbox(item, listContext);
      mediaTrigger?.addEventListener('click', openFn);
      mediaTrigger?.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openFn();
        }
      });
      detailBtn?.addEventListener('click', openFn);
      return card;
    }

    function renderChapter(cat) {
      currentCat = cat;
      const subset = LOOKS.filter((l) => l.cat === cat);
      const meta = CHAPTERS[cat] || CHAPTERS.royal;
      if (!subset.length) return;

      spread.className = 'chapter-spread is-chapter-mode';
      const lead = subset[0];
      const rest = subset.slice(1);
      const waChapter = `https://wa.me/${PHONE_WA}?text=${encodeURIComponent(
        `Hi Ishwar NX Vijayawada, I'm exploring your "${meta.headline}" collection and would like styling details.`
      )}`;

      spread.innerHTML = `
        <aside class="chapter-feature">
          <div class="feature-image-wrap media-skeleton" id="feature-lead-trigger" role="button" tabindex="0" aria-label="View featured outfit: ${lead.title}">
            <img src="${lead.src}" alt="${lead.title} — ${lead.sub}" loading="eager" />
          </div>
          <div class="feature-copy">
            <p class="section-eyebrow">${meta.code}</p>
            <h3>${meta.headline}</h3>
            <p>${meta.editorial}</p>
            <div class="feature-actions">
              <button type="button" class="btn btn-gold-dark btn-sm" id="feature-inspect-btn">View "${lead.title}"</button>
              <a href="${waChapter}" target="_blank" rel="noopener noreferrer" class="btn btn-crimson btn-sm">Ask About This Category</a>
            </div>
          </div>
        </aside>
        <div class="chapter-masonry" id="chapter-masonry"></div>
      `;

      const leadTrigger = document.getElementById('feature-lead-trigger');
      const leadBtn = document.getElementById('feature-inspect-btn');
      leadTrigger?.addEventListener('click', () => openLightbox(lead, subset));
      leadTrigger?.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(lead, subset);
        }
      });
      leadBtn?.addEventListener('click', () => openLightbox(lead, subset));

      const masonry = document.getElementById('chapter-masonry');
      rest.forEach((item) => masonry.appendChild(buildLookCard(item, subset)));
      hydrateSkeletons(spread);
    }

    function renderSearch(query) {
      const q = query.trim().toLowerCase();
      if (!q) {
        if (searchClear) searchClear.hidden = true;
        if (searchStatus) searchStatus.textContent = '';
        renderChapter(currentCat);
        return;
      }

      if (searchClear) searchClear.hidden = false;
      const matches = LOOKS.filter((l) =>
        `${l.title} ${l.sub} ${l.catLabel} ${l.desc}`.toLowerCase().includes(q)
      );

      spread.className = 'chapter-spread';
      if (!matches.length) {
        if (searchStatus) searchStatus.textContent = `0 outfits found for "${query.trim()}".`;
        spread.innerHTML = `
          <div class="search-empty">
            <h3>No outfits found</h3>
            <p>Try searching by outfit or color such as <strong>Sherwani</strong>, <strong>Dhoti</strong>, <strong>Bandhgala</strong>, <strong>Suit</strong>, or <strong>Kurta</strong>.</p>
          </div>
        `;
        return;
      }

      if (searchStatus) {
        searchStatus.textContent = `Showing ${matches.length} ${matches.length === 1 ? 'outfit' : 'outfits'} for "${query.trim()}".`;
      }
      spread.innerHTML = '<div class="chapter-masonry" id="chapter-masonry"></div>';
      const masonry = document.getElementById('chapter-masonry');
      matches.forEach((item) => masonry.appendChild(buildLookCard(item, matches)));
      hydrateSkeletons(spread);
    }

    tabs.querySelectorAll('.chapter-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (searchInput) searchInput.value = '';
        if (searchClear) searchClear.hidden = true;
        if (searchStatus) searchStatus.textContent = '';

        tabs.querySelectorAll('.chapter-tab').forEach((c) => {
          c.classList.remove('active');
          c.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
        renderChapter(btn.dataset.cat || 'royal');
      });
    });

    searchInput?.addEventListener('input', (e) => renderSearch(e.target.value));
    searchClear?.addEventListener('click', () => {
      if (searchInput) {
        searchInput.value = '';
        searchInput.focus();
      }
      renderSearch('');
    });

    renderChapter('royal');
  }

  function initReelSwitcher() {
    const switcher = document.getElementById('reel-switcher');
    const video = document.getElementById('showcase-video');
    const label = document.getElementById('reel-active-label');
    const waLink = document.getElementById('reel-wa-link');
    if (!switcher || !video) return;

    const REELS = {
      showroom: {
        src: 'assets/video/showroom-besant-road.mp4',
        title: 'Besant Road Store — Wedding & Design Studio'
      },
      royal: {
        src: 'assets/video/royal-wedding-dhoti.mp4',
        title: 'Royal Wedding Silk Dhoti & Stole Video'
      },
      zardozi: {
        src: 'assets/video/zardozi-craft-macro.mp4',
        title: 'Hand-Stitched Gold Elephant Embroidery'
      },
      walkthrough: {
        src: 'assets/video/in-store-walkthrough.mp4',
        title: 'Inside Ishwar NX — Store Walkthrough'
      },
      atelier: {
        src: 'assets/video/hero-atelier-reel.mp4',
        title: 'Black Beaded Bandhgala Close-Up'
      }
    };

    switcher.querySelectorAll('.reel-row').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.reel || 'showroom';
        const data = REELS[key];
        if (!data) return;

        switcher.querySelectorAll('.reel-row').forEach((c) => {
          c.classList.remove('active');
          c.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');

        video.src = data.src;
        video.load();
        if (!SAVE_DATA) video.play().catch(() => {});
        if (label) label.textContent = data.title;
        if (waLink) {
          waLink.href = `https://wa.me/${PHONE_WA}?text=${encodeURIComponent(
            `Hi Ishwar NX Vijayawada, I watched your "${data.title}" reel on your website and would like to enquire.`
          )}`;
        }
      });
    });
  }

  function initLightbox() {
    const modal = document.getElementById('look-lightbox');
    const backdrop = document.getElementById('lb-backdrop');
    const closeBtn = document.getElementById('lb-close');
    const prevBtn = document.getElementById('lb-prev');
    const nextBtn = document.getElementById('lb-next');
    const img = document.getElementById('lb-img');
    const cat = document.getElementById('lb-cat');
    const title = document.getElementById('lb-title');
    const desc = document.getElementById('lb-desc');
    const waLink = document.getElementById('lb-wa');

    let lastFocus = null;
    let activeList = LOOKS;
    let activeIdx = 0;

    function renderItem(item) {
      img.src = item.src;
      img.alt = `${item.title} — ${item.sub}`;
      cat.textContent = item.catLabel;
      title.textContent = item.title;
      desc.textContent = item.desc;
      waLink.href = buildWaUrl(item);
    }

    function step(delta) {
      if (!activeList.length) return;
      activeIdx = (activeIdx + delta + activeList.length) % activeList.length;
      renderItem(activeList[activeIdx]);
    }

    function close() {
      if (!modal || modal.hidden) return;
      modal.hidden = true;
      document.body.style.overflow = '';
      if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
    }

    function open(item, list = LOOKS) {
      if (!modal) return;
      lastFocus = document.activeElement;
      activeList = list && list.length ? list : LOOKS;
      activeIdx = Math.max(0, activeList.findIndex((x) => x.id === item.id));
      renderItem(item);
      modal.hidden = false;
      document.body.style.overflow = 'hidden';
      closeBtn?.focus();
    }

    closeBtn?.addEventListener('click', close);
    backdrop?.addEventListener('click', close);
    prevBtn?.addEventListener('click', () => step(-1));
    nextBtn?.addEventListener('click', () => step(1));

    modal?.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        close();
        return;
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        step(-1);
        return;
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        step(1);
        return;
      }
      if (e.key === 'Tab') {
        const focusables = Array.from(modal.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'));
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });

    return open;
  }

  function initConciergeAndNav() {
    const form = document.getElementById('whatsapp-form');
    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('wa-name')?.value.trim() || 'Guest';
      const occasion = document.getElementById('wa-occasion')?.value || '';
      const collection = document.getElementById('wa-collection')?.value || '';
      const note = document.getElementById('wa-note')?.value.trim() || '';
      const lines = [
        'Hi Ishwar NX (The Design Studio),',
        `Name: ${name}`,
        `Occasion: ${occasion}`,
        `Collection: ${collection}`
      ];
      if (note) lines.push(`Note: ${note}`);
      window.open(`https://wa.me/${PHONE_WA}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener,noreferrer');
    });

    const toggle = document.getElementById('nav-toggle');
    const drawer = document.getElementById('mobile-drawer');
    if (toggle && drawer) {
      const closeDrawer = () => {
        toggle.setAttribute('aria-expanded', 'false');
        drawer.hidden = true;
      };
      toggle.addEventListener('click', () => {
        const expanded = toggle.getAttribute('aria-expanded') === 'true';
        toggle.setAttribute('aria-expanded', String(!expanded));
        drawer.hidden = expanded;
      });
      drawer.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', closeDrawer);
      });
      window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !drawer.hidden) {
          closeDrawer();
          toggle.focus();
        }
      });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    hydrateSkeletons();
    updateLiveStoreHours();
    initScrollSpyAndReveals();
    initVideoOptimization();
    const openLightbox = initLightbox();
    initHorizontalRunway(openLightbox);
    initLookbookChapters(openLightbox);
    initReelSwitcher();
    initConciergeAndNav();
  });
})();
