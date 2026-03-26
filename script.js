/* =========================================
   SOFIA — script.js
   Language switcher + Smooth scroll + Lightbox
   ========================================= */

'use strict';

/* --- Translations --- */
const translations = {
  en: {
    nav: { home: 'Home', about: 'About', media: 'Media', contact: 'Contact' },
    hero: {
      eyebrow: 'Jazz Vocalist',
      subtitle: 'Old-school jazz glamour for modern nights.',
      cta: 'Get in Touch',
      scroll: 'Scroll'
    },
    about: {
      kicker: 'About',
      heading: 'About Sofia',
      p1: 'Sofia is a jazz vocalist and songwriter known for her elegant stage presence, captivating voice, and timeless musical style. Rooted in jazz, soul, and R&B, she brings together old-school glamour, emotional depth, and real live performance — creating an atmosphere that feels both refined and alive.',
      p2: 'With years of stage experience, formal vocal training, and appearances at major festivals, concert venues, and cultural events, Sofia creates polished live performances for private events, sophisticated venues, and unforgettable evenings. Each performance is shaped with musicality, warmth, and a distinct sense of occasion.',
      tag1: 'Live Jazz Performance',
      tag2: 'Private Events',
      tag3: 'Sophisticated Venues'
    },
    media: {
      kicker: 'Media',
      heading: 'Media',
      intro: 'A curated selection of performance moments, stage highlights, and live atmosphere.',
      videoKicker: 'Video',
      videoHeading: 'Selected Live Performance',
      videoBody: 'A direct performance moment from the stage.',
      videoCta: 'Watch Video',
      videoCredit: 'Property of Mandarin Oriental Hotel Group Limited'
    },
    contact: {
      kicker: 'Contact',
      heading: 'Get in Touch',
      intro: 'For bookings, private events, and elegant evenings.',
      instagram: 'Instagram',
      email: 'Email',
      whatsapp: 'WhatsApp',
      instagramMeta: 'Open profile',
      emailMeta: 'Send an email',
      whatsappMeta: 'Start a chat'
    }
  },
  ru: {
    nav: { home: 'Главная', about: 'О Софии', media: 'Медиа', contact: 'Контакты' },
    hero: {
      eyebrow: 'Джазовая вокалистка',
      subtitle: 'Гламур старой джазовой школы для современных вечеров.',
      cta: 'Связаться',
      scroll: 'Листать'
    },
    about: {
      kicker: 'О Софии',
      heading: 'О Софии',
      p1: 'София — джазовая вокалистка и автор песен, известная своей элегантной сценической подачей, притягательным голосом и вневременным музыкальным стилем. Опираясь на джаз, соул и R&B, она соединяет гламур старой школы, эмоциональную глубину и настоящее живое исполнение, создавая атмосферу, которая ощущается одновременно изысканной и живой.',
      p2: 'Благодаря многолетнему сценическому опыту, профессиональной вокальной подготовке и выступлениям на крупных фестивалях, концертных площадках и культурных событиях, София создаёт выверенные живые выступления для частных мероприятий, утончённых площадок и незабываемых вечеров. Каждое выступление наполнено музыкальностью, теплом и тонким чувством момента.',
      tag1: 'Живой джазовый вокал',
      tag2: 'Частные мероприятия',
      tag3: 'Изысканные площадки'
    },
    media: {
      kicker: 'Медиа',
      heading: 'Медиа',
      intro: 'Подборка сценических моментов, ярких выступлений и живой атмосферы.',
      videoKicker: 'Видео',
      videoHeading: 'Избранный фрагмент живого выступления',
      videoBody: 'Прямой момент со сцены — без лишних слов.',
      videoCta: 'Смотреть видео',
      videoCredit: 'Авторские права Mandarin Oriental Hotel Group Limited'
    },
    contact: {
      kicker: 'Контакты',
      heading: 'Связаться',
      intro: 'Для букинга, частных мероприятий и красивых музыкальных вечеров.',
      instagram: 'Instagram',
      email: 'Email',
      whatsapp: 'WhatsApp',
      instagramMeta: 'Открыть профиль',
      emailMeta: 'Написать письмо',
      whatsappMeta: 'Открыть чат в WhatsApp'
    }
  },
  'zh-HK': {
    nav: { home: '首頁', about: '關於 Sofia', media: '媒體', contact: '聯絡' },
    hero: {
      eyebrow: '爵士女聲',
      subtitle: '將舊派爵士魅力帶進現代夜色。',
      cta: '聯絡我',
      scroll: '向下'
    },
    about: {
      kicker: '關於 Sofia',
      heading: '關於 Sofia',
      p1: 'Sofia 是一位爵士女歌手兼創作人，以優雅台風、迷人聲線與歷久不衰的音樂氣質見稱。她的音樂根植於爵士、靈魂樂與 R&B，結合復古魅力、情感層次與真實現場演出，營造出既細緻又生動的氛圍。',
      p2: '憑藉多年舞台經驗、專業聲樂訓練，以及於大型音樂節、演出場地與文化活動中的歷練，Sofia 為私人活動、精緻場地與難忘夜晚帶來講究而完整的現場演出。每一次表演都帶著音樂感、溫度，以及對場合的拿捏。',
      tag1: '現場爵士演出',
      tag2: '私人活動',
      tag3: '高雅場地'
    },
    media: {
      kicker: '媒體',
      heading: '媒體',
      intro: '精選舞台時刻、演出亮點與現場氛圍。',
      videoKicker: '影片',
      videoHeading: '精選現場演出片段',
      videoBody: '一段直接來自舞台的現場時刻。',
      videoCta: '觀看影片',
      videoCredit: '版權屬 Mandarin Oriental Hotel Group Limited'
    },
    contact: {
      kicker: '聯絡',
      heading: '聯絡我',
      intro: '適合活動邀約、私人演出與高雅夜晚的現場音樂。',
      instagram: 'Instagram',
      email: '電郵',
      whatsapp: 'WhatsApp',
      instagramMeta: '開啟個人頁面',
      emailMeta: '傳送電郵',
      whatsappMeta: '開啟 WhatsApp 對話'
    }
  }
};

/* --- Helpers --- */
function getNested(obj, path) {
  return path.split('.').reduce((acc, part) => acc?.[part], obj);
}

/* --- Language Switcher --- */
function applyLanguage(lang) {
  const data = translations[lang] || translations.en;
  document.documentElement.lang = lang === 'zh-HK' ? 'zh-Hant-HK' : lang;

  document.querySelectorAll('[data-i18n]').forEach((node) => {
    const val = getNested(data, node.dataset.i18n);
    if (val != null) node.textContent = val;
  });

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  localStorage.setItem('sofia-lang', lang);
}

/* --- Menu --- */
function toggleMenu(force) {
  const isOpen = typeof force === 'boolean' ? force : !document.querySelector('.site-menu')?.classList.contains('is-open');
  const menu = document.querySelector('.site-menu');
  const toggle = document.querySelector('.menu-toggle');

  menu?.classList.toggle('is-open', isOpen);
  toggle?.classList.toggle('is-open', isOpen);
  toggle?.setAttribute('aria-expanded', String(isOpen));
  toggle?.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
  menu?.setAttribute('aria-hidden', String(!isOpen));
  document.body.classList.toggle('menu-open', isOpen);
}

/* --- Header scroll state --- */
function updateHeader() {
  const header = document.querySelector('.site-header');
  header?.classList.toggle('is-scrolled', window.scrollY > 40);
}

/* --- Curtain animation --- */
function updateCurtains() {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  const rect = hero.getBoundingClientRect();
  const winH = window.innerHeight || 1;
  const progress = Math.min(Math.max((winH - rect.top) / (winH + rect.height * 0.15), 0), 1);
  document.documentElement.style.setProperty('--curtain-progress', progress.toFixed(3));
}

/* --- Lightbox --- */
function closeLightbox() {
  const lb = document.getElementById('lightbox');
  if (!lb || !lb.open) return;
  const vid = lb.querySelector('video');
  if (vid) { vid.pause(); vid.currentTime = 0; }
  lb.close();
  document.getElementById('lightbox-body').innerHTML = '';
}

function openLightboxImage(src, alt) {
  const lb = document.getElementById('lightbox');
  const body = document.getElementById('lightbox-body');
  body.innerHTML = `<figure><img src="${src}" alt="${alt}"></figure>`;
  lb.showModal();
}

function openLightboxVideo(src, poster, credit) {
  const lb = document.getElementById('lightbox');
  const body = document.getElementById('lightbox-body');
  body.innerHTML = `
    <figure>
      <video controls playsinline preload="metadata" poster="${poster}">
        <source src="${src}" type="video/mp4">
      </video>
      ${credit ? `<figcaption>${credit}</figcaption>` : ''}
    </figure>
  `;
  lb.showModal();
}

/* --- Reveal on scroll (IntersectionObserver) --- */
function initReveal() {
  const nodes = document.querySelectorAll('.reveal');
  if (!nodes.length) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    nodes.forEach((n) => n.classList.add('is-visible'));
    return;
  }
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-visible');
        obs.unobserve(e.target);
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
  );
  nodes.forEach((n) => obs.observe(n));
}

/* --- Event listeners --- */
// Menu toggle
document.querySelector('.menu-toggle')?.addEventListener('click', () => toggleMenu());

// Close menu on nav link click
document.querySelectorAll('.site-menu a').forEach((link) => {
  link.addEventListener('click', () => toggleMenu(false));
});

// Escape key closes menu + lightbox
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    toggleMenu(false);
    closeLightbox();
  }
});

// Language buttons
document.querySelectorAll('.lang-btn').forEach((btn) => {
  btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
});

// Media triggers (lightbox)
document.querySelectorAll('.media-trigger').forEach((trigger) => {
  trigger.addEventListener('click', () => {
    const type = trigger.dataset.type;
    if (type === 'image') {
      openLightboxImage(trigger.dataset.src, trigger.dataset.alt || '');
    } else if (type === 'video') {
      openLightboxVideo(trigger.dataset.src, trigger.dataset.poster || '', trigger.dataset.credit || '');
    }
  });
});

// Lightbox close button
document.getElementById('lightbox-close')?.addEventListener('click', closeLightbox);

// Click outside lightbox content closes it
document.getElementById('lightbox')?.addEventListener('click', (e) => {
  const body = document.getElementById('lightbox-body');
  const rect = body.getBoundingClientRect();
  const outside = e.clientX < rect.left || e.clientX > rect.right ||
                  e.clientY < rect.top  || e.clientY > rect.bottom;
  if (outside) closeLightbox();
});

// Scroll + resize handlers
window.addEventListener('scroll', () => {
  updateHeader();
  updateCurtains();
}, { passive: true });
window.addEventListener('resize', updateCurtains, { passive: true });

/* --- Init --- */
applyLanguage(localStorage.getItem('sofia-lang') || 'en');
initReveal();
updateCurtains();
updateHeader();
