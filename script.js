// Typewriter effect for hero section
document.addEventListener('DOMContentLoaded', function() {
  var typewriter = document.getElementById('typewriter');
  if (typewriter) {
    var lines = [
      "Graphic Design | Web Development | Digital Solutions",
      "Crafting modern, accessible, and visually engaging digital experiences — from brand identities to responsive websites that convert."
    ];
    var line = 0, char = 0;
    function typeNext() {
      if (line < lines.length) {
        if (char <= lines[line].length) {
          var text = lines.slice(0, line).join('\n') + (line > 0 ? '\n' : '') + lines[line].slice(0, char);
          typewriter.innerHTML = text.replace(/\n/g, '<br>') + '<span class="typewriter-cursor">|</span>';
          char++;
          setTimeout(typeNext, 40);
        } else {
          line++;
          char = 0;
          setTimeout(typeNext, 700);
        }
      } else {
        // Remove cursor after typing is done
        var finalText = lines.join('\n');
        typewriter.innerHTML = finalText.replace(/\n/g, '<br>');
      }
    }
    typeNext();
  }
});
// Basic interactivity: hamburger, mobile menu, dark mode toggle, contact form handler, set year

// DOM elements
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const darkToggle = document.getElementById('darkToggle');
const darkToggleMobile = document.getElementById('darkToggleMobile');
const yearEl = document.getElementById('year');

// set current year
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Hamburger toggle
if (hamburger) {
  hamburger.addEventListener('click', () => {
    const expanded = hamburger.getAttribute('aria-expanded') === 'true';
    hamburger.setAttribute('aria-expanded', String(!expanded));
    mobileMenu.classList.toggle('hidden');
  });
  // Close mobile menu when a link is clicked
  if (mobileMenu) {
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }
}

// Dark mode utilities
function enableDark(enable){
  const html = document.documentElement;
  if(enable){
    html.classList.add('dark');
    localStorage.setItem('theme','dark');
    if(darkToggle) darkToggle.setAttribute('aria-pressed','true');
  } else {
    html.classList.remove('dark');
    localStorage.setItem('theme','light');
    if(darkToggle) darkToggle.setAttribute('aria-pressed','false');
  }
}

// initialize theme from localStorage or system
(function(){
  const stored = localStorage.getItem('theme');
  if(stored === 'dark') enableDark(true);
  else if(stored === 'light') enableDark(false);
  else if(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) enableDark(true);
})();

// toggle buttons
if(darkToggle) darkToggle.addEventListener('click', ()=> enableDark(!document.documentElement.classList.contains('dark')));
if(darkToggleMobile) darkToggleMobile.addEventListener('click', ()=> { enableDark(!document.documentElement.classList.contains('dark')); mobileMenu.classList.add('hidden'); });

// Contact form handler (no backend) — graceful accessible feedback
const contactForm = document.getElementById('contactForm');
const contactSuccess = document.getElementById('contactSuccess');
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const messageError = document.getElementById('messageError');
function validateEmail(email) {
  return /^\S+@\S+\.\S+$/.test(email);
}
if(contactForm){
  contactForm.addEventListener('submit', (e) =>{
    e.preventDefault();
    let valid = true;
    const name = contactForm.name.value.trim();
    const email = contactForm.email.value.trim();
    const message = contactForm.message.value.trim();
    if(!name){ nameError.classList.remove('hidden'); valid = false; } else { nameError.classList.add('hidden'); }
    if(!validateEmail(email)){ emailError.classList.remove('hidden'); valid = false; } else { emailError.classList.add('hidden'); }
    if(!message){ messageError.classList.remove('hidden'); valid = false; } else { messageError.classList.add('hidden'); }
    if(!valid) return;
    // Send message via WhatsApp to 09017896194
    const phone = '2349017896194';
    const text = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nMessage: ${message}`);
    const waUrl = `https://wa.me/${phone}?text=${text}`;
    window.open(waUrl, '_blank');
    contactForm.reset();
    contactForm.classList.add('hidden');
    contactSuccess.classList.remove('hidden');
    setTimeout(()=>{
      contactSuccess.classList.add('hidden');
      contactForm.classList.remove('hidden');
    }, 3500);
  });
  // Real-time validation
  contactForm.name.addEventListener('input', ()=> nameError.classList.add('hidden'));
  contactForm.email.addEventListener('input', ()=> emailError.classList.add('hidden'));
  contactForm.message.addEventListener('input', ()=> messageError.classList.add('hidden'));
}
// Copy to clipboard for contact icons
document.querySelectorAll('.contact-icon').forEach(btn => {
  btn.addEventListener('click', () => {
    const val = btn.getAttribute('data-copy');
    navigator.clipboard.writeText(val);
    btn.innerHTML += ' <span class="text-green-600 font-bold">Copied!</span>';
    setTimeout(()=>{
      btn.innerHTML = btn.innerHTML.replace(' <span class="text-green-600 font-bold">Copied!</span>', '');
    }, 1200);
  });
});

// Download CV confirmation
// Animate skill bars and percentage counters on scroll
// Blog posts data
// Testimonials data
const testimonials = [
  {
    name: "Jane Doe",
    role: "CEO, Example Co.",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    text: "Taiwo delivered an outstanding website — beautiful design and fast turn-around. Sales increased within weeks.",
    rating: 5
  },
  {
    name: "John Smith",
    role: "Founder",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    text: "Professional, communicative, and clever — the new brand identity helped our product stand out.",
    rating: 4
  },
  {
    name: "Aisha Bello",
    role: "Product Manager, TechFlow",
    avatar: "https://randomuser.me/api/portraits/women/68.jpg",
    text: "Great communication and attention to detail. The e-commerce site exceeded our expectations!",
    rating: 5
  }
];

let testimonialIndex = 0;
function renderTestimonial(idx) {
  const slider = document.getElementById('testimonialSlider');
  if (!slider) return;
  const t = testimonials[idx];
  slider.innerHTML = `
    <blockquote class="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm testimonial-card animate-fade-in" style="min-height:180px;">
      <div class="flex items-center gap-4 mb-3">
        <img src="${t.avatar}" alt="${t.name}" class="w-12 h-12 rounded-full object-cover border-2 border-sky-400">
        <div>
          <span class="block font-semibold">${t.name}</span>
          <span class="block text-xs text-gray-500">${t.role}</span>
          <div class="flex gap-1 mt-1">${'★'.repeat(t.rating)}${'☆'.repeat(5-t.rating)}</div>
        </div>
      </div>
      <p class="italic">“${t.text}”</p>
    </blockquote>
  `;
}

document.addEventListener('DOMContentLoaded', () => {
  renderTestimonial(testimonialIndex);
  document.querySelectorAll('.testimonial-nav').forEach(btn => {
    btn.addEventListener('click', () => {
      const dir = btn.getAttribute('data-dir');
      if (dir === 'next') testimonialIndex = (testimonialIndex + 1) % testimonials.length;
      else testimonialIndex = (testimonialIndex - 1 + testimonials.length) % testimonials.length;
      renderTestimonial(testimonialIndex);
    });
  });
});
const blogPosts = [
  {
    id: 1,
    title: "How I design landing pages",
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=400&q=80",
    summary: "A short summary of the process.",
    content: "I start with research, wireframes, and moodboards. Then I design in Figma, test with users, and iterate for conversion.",
    tags: ["Design", "Landing Page"],
    category: "design",
    author: "Ahmad Taiwo",
    date: "Sep 2025"
  },
  {
    id: 2,
    title: "Design tips for small businesses",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80",
    summary: "Practical tips for improving brand perception.",
    content: "Focus on consistency, clarity, and customer needs. Use color psychology and simple layouts for trust.",
    tags: ["Design", "Tips"],
    category: "tips",
    author: "Ahmad Taiwo",
    date: "Sep 2025"
  },
  {
    id: 3,
    title: "How to animate with CSS & JS",
    image: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80",
    summary: "Make your site pop with smooth animations.",
    content: "Use keyframes for entrance, hover, and scroll effects. Combine CSS transitions with JS for interactivity.",
    tags: ["Dev", "Animation"],
    category: "dev",
    author: "Ahmad Taiwo",
    date: "Sep 2025"
  },
  {
    id: 4,
    title: "Quick SEO wins for portfolios",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=400&q=80",
    summary: "Boost your visibility with simple steps.",
    content: "Optimize titles, meta tags, and images. Use semantic HTML and fast hosting for better rankings.",
    tags: ["Tips", "SEO"],
    category: "tips",
    author: "Ahmad Taiwo",
    date: "Sep 2025"
  }
];

// Render blog posts
function renderBlogPosts(posts) {
  const grid = document.getElementById('blogGrid');
  if (!grid) return;
  grid.innerHTML = '';
  posts.forEach((post, i) => {
    const card = document.createElement('article');
    card.className = `bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm blog-card slide-in-left card-animate hover:scale-105 transition-all duration-300 cursor-pointer`;
    card.style.animationDelay = `${0.05 + i * 0.1}s`;
    card.setAttribute('tabindex', '0');
    card.innerHTML = `
      <img src="${post.image}" alt="${post.title}" class="w-full h-28 object-cover rounded mb-3">
      <h4 class="font-semibold">${post.title}</h4>
      <div class="flex gap-2 mt-2">${post.tags.map(tag => `<span class='px-2 py-1 rounded bg-sky-100 dark:bg-teal-900 text-xs text-sky-700 dark:text-teal-300'>${tag}</span>`).join('')}</div>
      <p class="text-sm mt-2">${post.summary}</p>
    `;
    card.addEventListener('click', () => openBlogModal(post));
    card.addEventListener('keyup', (e) => { if(e.key==='Enter'||e.key===' ') openBlogModal(post); });
    grid.appendChild(card);
  });
}

// Modal logic
function openBlogModal(post) {
  document.getElementById('blogModal').classList.remove('hidden');
  document.getElementById('modalImg').src = post.image;
  document.getElementById('modalTitle').textContent = post.title;
  document.getElementById('modalTags').innerHTML = post.tags.map(tag => `<span class='px-2 py-1 rounded bg-sky-100 dark:bg-teal-900 text-xs text-sky-700 dark:text-teal-300'>${tag}</span>`).join('');
  document.getElementById('modalContent').textContent = post.content;
  document.getElementById('modalAuthor').textContent = post.author;
  document.getElementById('modalDate').textContent = post.date;
}
document.getElementById('closeBlogModal').addEventListener('click', () => {
  document.getElementById('blogModal').classList.add('hidden');
});
document.getElementById('blogModal').addEventListener('click', (e) => {
  if (e.target === e.currentTarget) document.getElementById('blogModal').classList.add('hidden');
});

// Filter logic
document.querySelectorAll('.blog-filter').forEach(btn => {
  btn.addEventListener('click', () => {
    const cat = btn.getAttribute('data-cat');
    let filtered = blogPosts;
    if (cat !== 'all') filtered = blogPosts.filter(p => p.category === cat);
    renderBlogPosts(filtered);
  });
});

// Search logic
document.getElementById('blogSearch').addEventListener('input', function() {
  const val = this.value.toLowerCase();
  const filtered = blogPosts.filter(post =>
    post.title.toLowerCase().includes(val) ||
    post.tags.some(tag => tag.toLowerCase().includes(val))
  );
  renderBlogPosts(filtered);
});

// Initial render
document.addEventListener('DOMContentLoaded', () => {
  renderBlogPosts(blogPosts);
  // Filter logic
  document.querySelectorAll('.blog-filter').forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = btn.getAttribute('data-cat');
      let filtered = blogPosts;
      if (cat !== 'all') {
        filtered = blogPosts.filter(post =>
          post.tags.map(tag => tag.toLowerCase()).includes(cat)
        );
      }
      renderBlogPosts(filtered);
    });
  });
  // Search logic
  const blogSearch = document.getElementById('blogSearch');
  if (blogSearch) {
    blogSearch.addEventListener('input', function() {
      const val = this.value.toLowerCase();
      const filtered = blogPosts.filter(post =>
        post.title.toLowerCase().includes(val) ||
        post.tags.some(tag => tag.toLowerCase().includes(val))
      );
      renderBlogPosts(filtered);
    });
  }
});
function animateSkillBars() {
  var skillBars = document.querySelectorAll('.skill-bar');
  skillBars.forEach(function(bar) {
    var percent = bar.getAttribute('data-width');
    bar.style.width = percent;
    // Move highlight
    let highlight = bar.querySelector('.skill-highlight');
    if (!highlight) {
      highlight = document.createElement('span');
      highlight.className = 'skill-highlight';
      bar.appendChild(highlight);
    }
    highlight.style.left = percent;
    // Animate percent
    var counter = bar.querySelector('.skill-percent');
    if (counter) {
      let val = 0;
      let target = parseInt(percent);
      let interval = setInterval(function() {
        if (val < target) {
          val++;
          counter.textContent = val + '%';
        } else {
          counter.textContent = target + '%';
          counter.classList.add('pop');
          setTimeout(()=>counter.classList.remove('pop'), 400);
          clearInterval(interval);
        }
      }, 12);
    }
    // Tooltip
    bar.addEventListener('mouseenter', function() {
      var tip = bar.parentElement.querySelector('.skill-tooltip');
      if (tip) tip.style.display = 'block';
    });
    bar.addEventListener('mouseleave', function() {
      var tip = bar.parentElement.querySelector('.skill-tooltip');
      if (tip) tip.style.display = 'none';
    });
  });
}

function isInViewport(el) {
  const rect = el.getBoundingClientRect();
  return (
    rect.top < window.innerHeight &&
    rect.bottom > 0
  );
}

window.addEventListener('scroll', function() {
  document.querySelectorAll('.skill-card').forEach(function(card) {
    if (isInViewport(card)) {
      animateSkillBars();
    }
  });
});

document.addEventListener('DOMContentLoaded', function() {
  animateSkillBars();
});
document.addEventListener('DOMContentLoaded', () => {
  const cvBtn = document.querySelector('a[download]');
  if(cvBtn){
    cvBtn.addEventListener('click', function(e){
      setTimeout(() => {
        alert('CV download started!');
      }, 200);
    });
  }
});


// Animate skill progress bars on page load
// Scroll-triggered entrance animation for sections and cards
function revealOnScroll() {
  const sections = document.querySelectorAll('.section-animate');
  const cards = document.querySelectorAll('.card-animate');
  const reveal = (el) => {
    const rect = el.getBoundingClientRect();
    return rect.top < window.innerHeight - 60;
  };
  sections.forEach(sec => {
    if (reveal(sec)) sec.classList.add('visible');
  });
  cards.forEach(card => {
    if (reveal(card)) card.classList.add('visible');
  });
}
window.addEventListener('scroll', revealOnScroll);
window.addEventListener('DOMContentLoaded', revealOnScroll);
window.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.skill-bar').forEach(bar => {
    const width = bar.getAttribute('data-width');
    setTimeout(() => {
      bar.style.width = width;
    }, 400);
  });
});

// Small accessibility enhancement: add keyboard handler for hamburger (Enter/Space)
if(hamburger){
  hamburger.addEventListener('keyup', (e)=>{
    if(e.key === 'Enter' || e.key === ' ') hamburger.click();
  });
}