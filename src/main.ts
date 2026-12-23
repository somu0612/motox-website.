
import emailjs from '@emailjs/browser';
import './style.css';

type Motorcycle = {
  name: string;
  category: string;
  price: string;
  engine: string;
  power: string;
  topSpeed: string;
  mileage: string;
  image: string;
  tag: string;
};

const motorcycles: Motorcycle[] = 
[    
  {
    name: 'Apex RR 1000',
    category: 'SPORT',
    price: '₹18.50 lakh*',
    engine: '999 cc',
    power: '205 HP',
    topSpeed: '299 km/h',
    mileage: '15 km/l',
    tag: 'TRACK INSPIRED',
    image: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1100&q=85'
  },
  {
    name: 'Streetline 650',
    category: 'NAKED',
    price: '₹7.25 lakh*',
    engine: '648 cc',
    power: '68 HP',
    topSpeed: '190 km/h',
    mileage: '23 km/l',
    tag: 'CITY REBEL',
    image: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=1100&q=85'
  },
  {
    name: 'Nomad X 800',
    category: 'ADVENTURE',
    price: '₹11.90 lakh*',
    engine: '799 cc',
    power: '95 HP',
    topSpeed: '210 km/h',
    mileage: '20 km/l',
    tag: 'BUILT TO EXPLORE',
    image: 'https://cld.accentuate.io/4772121837654/1754561364890/R4000-situation.jpg?options=c_fit&v=1754561364890'
  },
  {
    name: 'Phantom R1',
    category: 'SPORT',
    price: '₹21.50 lakh*',
    engine: '998 cc',
    power: '200 HP',
    topSpeed: '299 km/h',
    mileage: '14 km/l',
    tag: 'PURE PERFORMANCE',
    image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1100&q=85'
  },
  {
    name: 'Urban Beast 500',
    category: 'NAKED',
    price: '₹5.80 lakh*',
    engine: '500 cc',
    power: '47 HP',
    topSpeed: '170 km/h',
    mileage: '27 km/l',
    tag: 'STREET MACHINE',
    image: 'https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?auto=format&fit=crop&w=1100&q=85'
  },
  {
    name: 'Explorer ADV 900',
    category: 'ADVENTURE',
    price: '₹13.50 lakh*',
    engine: '895 cc',
    power: '105 HP',
    topSpeed: '220 km/h',
    mileage: '19 km/l',
    tag: 'BEYOND ROADS',
    image: 'https://images.unsplash.com/photo-1628757565369-30b9c228e263?auto=format&fit=crop&w=1100&q=85'
  }
 
];

const app = document.querySelector<HTMLDivElement>('#app');
if (!app) throw new Error('App root element was not found');

app.innerHTML = `
  <header class="site-header">
    <a class="brand" href="#home" aria-label="MotoX home">MOTO<span>X</span><i>.</i></a>
    <button class="menu-toggle" aria-label="Toggle navigation" aria-expanded="false">☰</button>
    <nav class="nav-links" aria-label="Main navigation">
      <a href="#home">Home</a><a href="#bikes">Motorcycles</a><a href="#story">Our story</a><a href="#contact">Contact</a>
    </nav>
    <a class="header-cta" href="#bikes">Explore bikes <span>↗</span></a>
  </header>

  <main>
    <section class="hero" id="home">
      <img class="hero-image" id="hero-bike-image" src="${motorcycles[0].image}" alt="${motorcycles[0].name} motorcycle" />
      <div class="hero-shade"></div>
      <div class="hero-bike-details" id="hero-bike-details" aria-live="polite">
        <p class="detail-kicker">BIKE SPECIFICATIONS</p>
        <h2 id="hero-bike-name">${motorcycles[0].name}</h2>
        <div class="detail-grid">
          <span><small>TOP SPEED</small><strong id="hero-speed">${motorcycles[0].topSpeed}</strong></span>
          <span><small>HORSEPOWER</small><strong id="hero-power">${motorcycles[0].power}</strong></span>
          <span><small>MILEAGE</small><strong id="hero-mileage">${motorcycles[0].mileage}</strong></span>
          <span><small>ENGINE</small><strong id="hero-engine">${motorcycles[0].engine}</strong></span>
        </div>
      </div>
      <div class="hero-carousel-controls" aria-label="Motorcycle image controls">
        <button class="carousel-arrow" id="bike-prev" type="button" aria-label="Previous motorcycle">&#8592;</button>
        <span class="carousel-count" id="hero-count">01 <i>/ 06</i></span>
        <button class="carousel-arrow" id="bike-next" type="button" aria-label="Next motorcycle">&#8594;</button>
      </div>
      <div class="hero-content">
        <p class="eyebrow"><span></span> THE ROAD IS YOURS</p>
        <h1>RIDE BEYOND<br /><em>LIMITS.</em></h1>
        <p class="hero-copy">Not made to follow the road. Made to own it.<br />Find the machine that moves you.</p>
        <a class="primary-button" href="#bikes">Discover the range <span>↗</span></a>
      </div>
      <div class="hero-bottom"><span id="hero-bottom-count">01 / 06</span><span>ENGINEERED FOR THE UNEXPECTED</span><span>SCROLL TO EXPLORE ↓</span></div>
    </section>

    <section class="intro section-wrap" id="story">
      <p class="eyebrow dark"><span></span> MORE THAN A MACHINE</p>
      <div class="intro-grid"><h2>BUILT FOR THE<br /><em>FEELING.</em></h2><p>Some rides take you places. The right ride makes you feel alive. At MotoX, we celebrate bold design, thrilling performance and the freedom of two wheels.</p></div>
    </section>

    <section class="bikes-section" id="bikes">
      <div class="section-wrap">
        <div class="section-heading"><div><p class="eyebrow"><span></span> FIND YOUR MACHINE</p><h2>THE LINEUP<span>.</span></h2></div><p>Different personalities.<br />One shared obsession.</p></div>
        <div class="filters" role="group" aria-label="Filter motorcycles">
          <button class="filter active" data-filter="ALL">All bikes</button>
          <button class="filter" data-filter="SPORT">Sport</button>
          <button class="filter" data-filter="NAKED">Naked</button>
          <button class="filter" data-filter="ADVENTURE">Adventure</button>
        </div>
        <div class="bike-grid" id="bike-grid"></div>
        <p class="disclaimer">*Illustrative model names and prices for this demo website. Confirm actual specifications and on-road prices with the manufacturer or dealer.</p>
      </div>
    </section>

    <section class="manifesto">
      <div class="manifesto-image"></div><div class="manifesto-content"><p class="eyebrow"><span></span> THE MOTX MINDSET</p><h2>LESS TALK.<br /><em>MORE THROTTLE.</em></h2><p>Take the long way home. Chase the sunrise. Make every kilometre count.</p><a class="text-link" href="#contact">START YOUR JOURNEY <span>↗</span></a></div>
    </section>

    <section class="contact-section section-wrap" id="contact">
      <div><p class="eyebrow dark"><span></span> LET'S CONNECT</p><h2>YOUR NEXT RIDE<br />STARTS <em>HERE.</em></h2><p class="contact-copy">Have a question or want to know more? Send us an enquiry.</p></div>
      <form id="contact-form" class="contact-form">
        <label for="name">Your name</label><input id="name" name="name" placeholder="Enter your name" required />
        <label for="email">Email address</label><input id="email" name="email" type="email" placeholder="you@example.com" required />
        <label for="interest">Interested in</label><select id="interest" name="interest"><option>Apex RR 1000</option><option>Streetline 650</option><option>Nomad X 800</option><option>Just exploring</option></select>
        <button class="primary-button" type="submit">Send enquiry <span>↗</span></button><p class="form-message" id="form-message" aria-live="polite"></p>
      </form>
    </section>
  </main>

  <footer><a class="brand" href="#home">MOTO<span>X</span><i>.</i></a><p>BUILT FOR THE RIDE. © 2026 MOTOX DEMO.</p><a href="#home">BACK TO TOP ↑</a></footer>
`;

let activeBikeIndex = 0;

const heroImage = document.querySelector<HTMLImageElement>('#hero-bike-image')!;
const heroSection = document.querySelector<HTMLElement>('.hero')!;

const updateHeroBike = (nextIndex: number): void => {
  activeBikeIndex = (nextIndex + motorcycles.length) % motorcycles.length;
  // Hide hero heading when switching motorcycles
document.querySelector('.hero-content')?.classList.add('carousel-hidden');

  const bike = motorcycles[activeBikeIndex];

  heroImage.classList.add('changing');

  window.setTimeout(() => {
    heroImage.src = bike.image;
    heroImage.alt = `${bike.name} motorcycle`;

    document.querySelector('#hero-bike-name')!.textContent = bike.name;
    document.querySelector('#hero-speed')!.textContent = bike.topSpeed;
    document.querySelector('#hero-power')!.textContent = bike.power;
    document.querySelector('#hero-mileage')!.textContent = bike.mileage;
    document.querySelector('#hero-engine')!.textContent = bike.engine;

    const count = String(activeBikeIndex + 1).padStart(2, '0');
    const total = String(motorcycles.length).padStart(2, '0');

    document.querySelector('#hero-count')!.innerHTML =
      `${count} <i>/ ${total}</i>`;

    document.querySelector('#hero-bottom-count')!.textContent =
      `${count} / ${total}`;

    heroImage.classList.remove('changing');
  }, 180);
};

// Previous and next buttons
document.querySelector('#bike-prev')!.addEventListener('click', () => {
  updateHeroBike(activeBikeIndex - 1);
});

document.querySelector('#bike-next')!.addEventListener('click', () => {
  updateHeroBike(activeBikeIndex + 1);
});

// Desktop: show specifications only while hovering over the bike image
const supportsHover = window.matchMedia(
  '(hover: hover) and (pointer: fine)'
);

heroImage.addEventListener('mouseenter', () => {
  if (supportsHover.matches) {
    heroImage.classList.add('show-specs');
  }
});

heroImage.addEventListener('mouseleave', () => {
  heroImage.classList.remove('show-specs');
});

// Mobile: tap the bike image to show or hide specifications
heroImage.addEventListener('click', () => {
  if (!supportsHover.matches) {
    heroImage.classList.toggle('show-specs');
  }
});

// Keyboard navigation
document.addEventListener('keydown', (event: KeyboardEvent) => {
  const target = event.target as HTMLElement | null;

  if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) {
    return;
  }

  if (event.key === 'ArrowLeft') {
    updateHeroBike(activeBikeIndex - 1);
  }

  if (event.key === 'ArrowRight') {
    updateHeroBike(activeBikeIndex + 1);
  }
});

// Mobile swipe navigation
let touchStartX = 0;

heroSection.addEventListener('touchstart', (event: TouchEvent) => {
  touchStartX = event.changedTouches[0].screenX;
}, { passive: true });

heroSection.addEventListener('touchend', (event: TouchEvent) => {
  const touchEndX = event.changedTouches[0].screenX;
  const difference = touchStartX - touchEndX;

  if (Math.abs(difference) > 50) {
    updateHeroBike(
      difference > 0 ? activeBikeIndex + 1 : activeBikeIndex - 1
    );
  }
}, { passive: true });


const grid = document.querySelector<HTMLDivElement>('#bike-grid')!;
function renderBikes(filter = 'ALL'): void {
  const visibleBikes = motorcycles.filter((bike) => filter === 'ALL' || bike.category === filter);
  grid.innerHTML = visibleBikes.map((bike) => `
    <article class="bike-card">
      <div class="bike-photo"><img src="${bike.image}" alt="${bike.name} motorcycle" loading="lazy" /><span class="bike-tag">${bike.tag}</span></div>
      <div class="bike-info"><div><p class="bike-category">${bike.category}</p><h3>${bike.name}</h3></div><span class="bike-price">${bike.price}</span></div>
      <div class="bike-specs"><span><small>ENGINE</small>${bike.engine}</span><span><small>MAX POWER</small>${bike.power}</span><a href="#contact" aria-label="Enquire about ${bike.name}">↗</a></div>
    </article>
  `).join('');
}
renderBikes();

document.querySelectorAll<HTMLButtonElement>('.filter').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelector('.filter.active')?.classList.remove('active');
    button.classList.add('active');
    renderBikes(button.dataset.filter ?? 'ALL');
  });
});

const menuToggle = document.querySelector<HTMLButtonElement>('.menu-toggle')!;
const nav = document.querySelector<HTMLElement>('.nav-links')!;
menuToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});
nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));
const contactForm = document.querySelector<HTMLFormElement>('#contact-form')!;
const formMessage = document.querySelector<HTMLParagraphElement>('#form-message')!;

contactForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  formMessage.textContent = 'Sending your enquiry...';

  try {
    await emailjs.sendForm(
      'service_vhm08jf',
       'template_8pe0an9',
      contactForm,
      {
        publicKey: 'tZCV0Bq_6gj3QFxQq',
      }
    );

    formMessage.textContent = 'Thank you! Your enquiry has been sent successfully.';
    contactForm.reset();

  } catch (error) {
    console.error('EmailJS status:', (error as any).status);
console.error('EmailJS details:', (error as any).text);
    formMessage.textContent = 'Unable to send your enquiry. Please try again.';
  }
});


// Fade out hero text as the user scrolls down
// Fade out hero text as the user scrolls down
const heroContent = document.querySelector<HTMLElement>('.hero-content')!;

window.addEventListener('scroll', () => {
  const heroHeight = heroSection.offsetHeight;
  const scrollProgress = Math.min(
    Math.max(window.scrollY / (heroHeight * 0.65), 0),
    1
  );

  heroContent.style.opacity = String(1 - scrollProgress);
  heroContent.style.transform =
    `translateY(${-50 * scrollProgress}px)`;
}, { passive: true });
