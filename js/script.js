/* ============================================================
   FoxEditor — JavaScript compartilhado
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  initLoader();
  initNavbar();
  initMobileMenu();
  initActiveLink();
  initScrollReveal();
  initParticles();
  initPortfolioFilters();
  initWatchModal();
  initFaq();
  initBackToTop();
  initContactForm();
  initThemeToggle();
  initSmoothScroll();
  initCookieBanner();
});

// ---------- Loader ----------
function initLoader() {
  const loader = document.getElementById("loader");
  if (!loader) return;
  window.addEventListener("load", () => {
    setTimeout(() => {
      loader.classList.add("loader-hidden");
    }, 600);
  });
}

// ---------- Navbar: esconder ao rolar para baixo ----------
function initNavbar() {
  const navbar = document.querySelector(".navbar");
  if (!navbar) return;
  let lastY = window.scrollY;
  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    if (y > lastY && y > 80) navbar.classList.add("hide");
    else navbar.classList.remove("hide");
    lastY = y;
  });
}

// ---------- Menu mobile ----------
function initMobileMenu() {
  const btn = document.querySelector(".mobile-menu-btn");
  const links = document.querySelector(".nav-links");
  if (!btn || !links) return;
  btn.addEventListener("click", () => {
    const show = links.classList.toggle("show");
    btn.setAttribute("aria-expanded", show);
  });
  document.querySelectorAll(".nav-links a").forEach((a) => {
    a.addEventListener("click", () => links.classList.remove("show"));
  });
}

// ---------- Link ativo com base na página ----------
function initActiveLink() {
  const page = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach((a) => {
    const href = a.getAttribute("href");
    if (href === page || (page === "" && href === "index.html")) {
      a.classList.add("active");
    }
  });
}

// ---------- Scroll reveal ----------
function initScrollReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

// ---------- Partículas animadas (Hero) ----------
function initParticles() {
  const canvas = document.getElementById("particles");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let width, height;
  let particles = [];

  function resize() {
    width = canvas.width = canvas.offsetWidth;
    height = canvas.height = canvas.offsetHeight;
  }
  window.addEventListener("resize", resize);
  resize();

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.5;
      this.vy = (Math.random() - 0.5) * 0.5;
      this.radius = Math.random() * 2 + 1;
      this.alpha = Math.random() * 0.5 + 0.1;
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(167, 139, 250, ${this.alpha})`;
      ctx.fill();
    }
  }

  for (let i = 0; i < 45; i++) particles.push(new Particle());

  function animate() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach((p) => {
      p.update();
      p.draw();
    });
    // linhas entre partículas próximas
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(167, 139, 250, ${0.1 - d / 1200})`;
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(animate);
  }
  animate();
}

// ---------- Filtros do portfólio ----------
function initPortfolioFilters() {
  const btns = document.querySelectorAll(".filtro-btn");
  const cards = document.querySelectorAll(".projeto-card");
  btns.forEach((btn) => {
    btn.addEventListener("click", () => {
      btns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filtro = btn.getAttribute("data-filtro");
      cards.forEach((card) => {
        if (filtro === "todos" || card.getAttribute("data-categoria") === filtro) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });
}

// ---------- Modal "Assistir" ----------
function initWatchModal() {
  const modal = document.getElementById("watchModal");
  if (!modal) return;
  const closeBtn = modal.querySelector(".modal-close");
  const openBtns = document.querySelectorAll(".btn-assistir");

  openBtns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const card = btn.closest(".projeto-card");
      const nome = card.querySelector("h3").textContent;
      const cat = card.querySelector(".categoria").textContent;
      document.getElementById("modalNome").textContent = nome;
      document.getElementById("modalCategoria").textContent = cat;
      modal.classList.add("open");
      document.body.style.overflow = "hidden";
    });
  });

  function fechar() {
    modal.classList.remove("open");
    document.body.style.overflow = "";
  }

  closeBtn.addEventListener("click", fechar);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) fechar();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") fechar();
  });
}

// ---------- FAQ ----------
function initFaq() {
  document.querySelectorAll(".faq-question").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      const open = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
    });
  });
}

// ---------- Voltar ao topo ----------
function initBackToTop() {
  const btn = document.getElementById("backToTop");
  if (!btn) return;
  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) btn.classList.add("visible");
    else btn.classList.remove("visible");
  });
  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// ---------- Formulário de contato (Supabase) ----------
function initContactForm() {
  const form = document.getElementById("contatoForm");
  if (!form) return;

  const supabaseUrl = window.SUPABASE_URL;
  const supabaseKey = window.SUPABASE_ANON_KEY;
  const supabaseReady = supabaseUrl && supabaseKey && window.supabase;

  if (!supabaseReady) {
    console.warn("Supabase não configurado: defina SUPABASE_URL e SUPABASE_ANON_KEY em contato.html.");
  }

  const supabase = supabaseReady ? window.supabase.createClient(supabaseUrl, supabaseKey) : null;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const original = btn.textContent;
    const status = form.querySelector(".form-status") || criarStatus(form);
    btn.textContent = "Enviando…";
    btn.disabled = true;
    status.textContent = "";
    status.className = "form-status";

    const payload = {
      nome: form.nome.value.trim(),
      email: form.email.value.trim(),
      mensagem: form.mensagem.value.trim()
    };

    if (!supabase) {
      status.textContent = "Supabase não configurado. Mensagem não enviada.";
      status.className = "form-status err";
      btn.textContent = original;
      btn.disabled = false;
      return;
    }

    try {
      const { error } = await supabase.from("contato_mensagens").insert([payload]);
      if (error) throw error;
      btn.textContent = "Mensagem enviada!";
      btn.style.background = "#22c55e";
      status.textContent = "Sua solicitação de orçamento foi enviada com sucesso.";
      status.className = "form-status ok";
      form.reset();
    } catch (err) {
      console.error(err);
      status.textContent = "Erro ao enviar. Tente novamente mais tarde.";
      status.className = "form-status err";
      btn.textContent = original;
    }

    btn.disabled = false;
    setTimeout(() => {
      btn.textContent = original;
      btn.style.background = "";
      status.textContent = "";
    }, 4000);
  });

  function criarStatus(form) {
    const el = document.createElement("p");
    el.className = "form-status";
    el.style.marginTop = "var(--space-sm)";
    el.style.fontSize = "var(--text-sm)";
    form.appendChild(el);
    return el;
  }
}

// ---------- Theme toggle (dark por padrão, mantém escolha) ----------
function initThemeToggle() {
  const toggle = document.querySelector(".theme-toggle");
  if (!toggle) return;
  toggle.addEventListener("click", () => {
    document.body.classList.toggle("light");
    localStorage.setItem(
      "foxtheme",
      document.body.classList.contains("light") ? "light" : "dark"
    );
  });
  if (localStorage.getItem("foxtheme") === "light") {
    document.body.classList.add("light");
  }
}

// ---------- Scroll suave para links internos ----------
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href");
      if (id === "#") return;
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
}

// ---------- Banner de cookies ----------
function initCookieBanner() {
  let banner = document.getElementById("cookieBanner");

  // Injeta o banner automaticamente em páginas que não o têm no HTML
  if (!banner) {
    const wrap = document.createElement("div");
    wrap.id = "cookieBanner";
    wrap.className = "cookie-banner";
    wrap.setAttribute("role", "dialog");
    wrap.setAttribute("aria-modal", "true");
    wrap.setAttribute("aria-label", "Cookies");
    const content = document.createElement("div");
content.className = "cookie-content";

const text = document.createElement("div");
text.innerHTML = "<strong>Usamos cookies</strong> para melhorar sua experiência no site. Ao continuar, você concorda com nossa ";
const link1 = document.createElement("a");
link1.href = "cookies.html";
link1.textContent = "Política de Cookies";
link1.style.color = "var(--purple-neon)";
link1.style.textDecoration = "underline";
const text2 = document.createTextNode(" e ");
const link2 = document.createElement("a");
link2.href = "privacidade.html";
link2.textContent = "Política de Privacidade";
link2.style.color = "var(--purple-neon)";
link2.style.textDecoration = "underline";

text.appendChild(link1);
text.appendChild(text2);
text.appendChild(link2);

const actions = document.createElement("div");
actions.className = "cookie-actions";

const btnAccept = document.createElement("button");
btnAccept.id = "cookieAccept";
btnAccept.className = "btn btn-primary";
btnAccept.style.padding = "0.6rem 1.2rem";
btnAccept.style.fontSize = "0.9rem";
btnAccept.textContent = "Aceitar";

const btnReject = document.createElement("button");
btnReject.id = "cookieReject";
btnReject.className = "btn btn-outline";
btnReject.style.padding = "0.6rem 1.2rem";
btnReject.style.fontSize = "0.9rem";
btnReject.style.marginLeft = "0.5rem";
btnReject.textContent = "Recusar";

actions.appendChild(btnAccept);
actions.appendChild(btnReject);

content.appendChild(text);
content.appendChild(actions);
wrap.appendChild(content);
    document.body.appendChild(wrap);
    banner = document.getElementById("cookieBanner");
  }

  const accepted = localStorage.getItem("foxCookies");
  if (accepted === "true" || accepted === "false") {
    banner.style.display = "none";
    return;
  }

  const acceptBtn = document.getElementById("cookieAccept");
  const rejectBtn = document.getElementById("cookieReject");

  const hide = (value) => {
    localStorage.setItem("foxCookies", String(value));
    banner.style.display = "none";
  };

  acceptBtn.addEventListener("click", () => hide(true));
  rejectBtn.addEventListener("click", () => hide(false));
}
