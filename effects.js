/* ============================================================
   高级动效模块 —— 独立文件，不改动原有内容与交互逻辑
   支持 prefers-reduced-motion 与触屏设备自动降级
   ============================================================ */
(function () {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  if (reduceMotion) return;

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  function hexToRgb(str) {
    const s = str.trim();
    if (s.startsWith("#")) {
      const h = s.slice(1);
      const full = h.length === 3 ? h.split("").map(c => c + c).join("") : h;
      return [parseInt(full.slice(0, 2), 16), parseInt(full.slice(2, 4), 16), parseInt(full.slice(4, 6), 16)];
    }
    const m = s.match(/\d+/g);
    return m ? m.slice(0, 3).map(Number) : [56, 189, 248];
  }

  function accentRgb() {
    return hexToRgb(getComputedStyle(document.documentElement).getPropertyValue("--accent") || "#38bdf8");
  }

  /* ---------- 1. 顶部滚动进度条 ---------- */
  function initProgress() {
    const bar = $("#scrollProgress");
    if (!bar) return;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = "scaleX(" + (max > 0 ? Math.min(window.scrollY / max, 1) : 0) + ")";
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  /* ---------- 2. 自定义光标 + 磁吸 ---------- */
  function initCursor() {
    if (!finePointer) return;
    const dot = $("#cursorDot");
    const ring = $("#cursorRing");
    const label = ring && ring.querySelector("span");
    if (!dot || !ring) return;

    document.body.classList.add("has-custom-cursor");
    let mx = -100, my = -100, rx = -100, ry = -100;
    let visible = false;

    window.addEventListener("mousemove", e => {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
      if (!visible) { visible = true; ring.classList.add("ready"); dot.classList.add("ready"); }
    }, { passive: true });

    document.addEventListener("mouseleave", () => {
      ring.classList.remove("ready"); dot.classList.remove("ready");
      visible = false;
    });

    function loop() {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      requestAnimationFrame(loop);
    }
    loop();

    document.addEventListener("mouseover", e => {
      const card = e.target.closest(".project-card");
      const interactive = e.target.closest("a, button, input, .skill-card, .project-card");
      ring.classList.toggle("hover", !!interactive);
      if (card) { ring.classList.add("view"); if (label) label.textContent = "查看"; }
      else { ring.classList.remove("view"); if (label) label.textContent = ""; }
    });

    /* 磁吸按钮 */
    $$(".btn, .icon-btn, .filter-btn").forEach(el => {
      el.addEventListener("mousemove", e => {
        const r = el.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.22;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.22;
        el.style.setProperty("--mag-x", dx.toFixed(1) + "px");
        el.style.setProperty("--mag-y", dy.toFixed(1) + "px");
      });
      el.addEventListener("mouseleave", () => {
        el.style.setProperty("--mag-x", "0px");
        el.style.setProperty("--mag-y", "0px");
      });
    });
  }

  /* ---------- 3. Hero 粒子星轨 ---------- */
  function initConstellation() {
    const canvas = $("#heroCanvas");
    const hero = $("#top");
    if (!canvas || !hero) return;
    const ctx = canvas.getContext("2d");
    let w = 0, h = 0, dpr = 1, particles = [], raf = 0, inView = true;
    let rgb = accentRgb();
    const mouse = { x: -999, y: -999 };

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = hero.clientWidth;
      h = hero.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.max(26, Math.min(64, Math.floor(w * h / 18000)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: 1 + Math.random() * 1.4
      }));
    }

    function frame() {
      if (document.hidden || !inView) { raf = 0; return; }
      ctx.clearRect(0, 0, w, h);
      const [cr, cg, cb] = rgb;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const dx = p.x - mouse.x, dy = p.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 130 && dist > 0.1) {
          p.vx += (dx / dist) * 0.035;
          p.vy += (dy / dist) * 0.035;
        }
        p.vx *= 0.985; p.vy *= 0.985;
        p.x += p.vx; p.y += p.vy;
        if (p.x < -10) p.x = w + 10; else if (p.x > w + 10) p.x = -10;
        if (p.y < -10) p.y = h + 10; else if (p.y > h + 10) p.y = -10;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${cr},${cg},${cb},0.55)`;
        ctx.fill();
      }
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i], b = particles[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 135) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(${cr},${cg},${cb},${(1 - d / 135) * 0.22})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(frame);
    }

    function start() { if (!raf) raf = requestAnimationFrame(frame); }
    resize();
    start();

    hero.addEventListener("mousemove", e => {
      const r = hero.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    }, { passive: true });
    hero.addEventListener("mouseleave", () => { mouse.x = -999; mouse.y = -999; });

    window.addEventListener("resize", () => { resize(); start(); });
    window.addEventListener("themechange", () => { rgb = accentRgb(); });
    new MutationObserver(() => { rgb = accentRgb(); }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    document.addEventListener("visibilitychange", () => { if (!document.hidden) start(); });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(entries => {
        inView = entries[0].isIntersecting;
        if (inView) start();
      }, { threshold: 0 }).observe(hero);
    }
  }

  /* ---------- 4. 终端 3D 视差 + 跟随光斑 ---------- */
  function initTilt() {
    if (!finePointer) return;
    const visual = $(".hero-visual");
    if (!visual) return;
    visual.addEventListener("mousemove", e => {
      const r = visual.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      visual.style.setProperty("--rx", ((0.5 - py) * 10).toFixed(2) + "deg");
      visual.style.setProperty("--ry", ((px - 0.5) * 12).toFixed(2) + "deg");
      visual.style.setProperty("--mx", (px * 100).toFixed(1) + "%");
      visual.style.setProperty("--my", (py * 100).toFixed(1) + "%");
    }, { passive: true });
    visual.addEventListener("mouseleave", () => {
      visual.style.setProperty("--rx", "0deg");
      visual.style.setProperty("--ry", "0deg");
    });
  }

  /* ---------- 5. 项目卡片光追边框 ---------- */
  function initCardSpotlight() {
    document.addEventListener("mousemove", e => {
      const card = e.target.closest(".project-card, .skill-card");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", (e.clientX - r.left).toFixed(1) + "px");
      card.style.setProperty("--my", (e.clientY - r.top).toFixed(1) + "px");
    }, { passive: true });
  }

  /* ---------- 6. 标题逐字遮罩入场 ---------- */
  function initHeadingReveal() {
    const headings = $$(".section-head h2, .contact-inner h2");
    headings.forEach(h => {
      const text = h.textContent.trim();
      h.setAttribute("aria-label", text);
      h.innerHTML = Array.from(text).map((ch, i) =>
        `<span class="char-mask" aria-hidden="true"><span class="char" style="--i:${i}">${ch === " " ? "&nbsp;" : ch}</span></span>`
      ).join("");
    });
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("chars-in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.35 });
    headings.forEach(h => io.observe(h));
  }

  /* ---------- 7. 彩蛋：连点 Logo 5 次触发粒子爆发 ---------- */
  function initEasterEgg() {
    const brand = $(".brand");
    if (!brand) return;
    let clicks = 0, timer = null;
    const overlay = $("#burstCanvas");
    const ctx = overlay ? overlay.getContext("2d") : null;
    let parts = [], raf = 0;

    function burst() {
      if (!ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      overlay.width = innerWidth * dpr;
      overlay.height = innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const [r, g, b] = accentRgb();
      const cx = innerWidth / 2, cy = innerHeight / 2;
      const palette = [[r, g, b], [167, 139, 250], [52, 211, 153], [251, 191, 36]];
      parts = Array.from({ length: 110 }, () => {
        const angle = Math.random() * Math.PI * 2;
        const speed = 3 + Math.random() * 9;
        return {
          x: cx, y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 2,
          size: 2 + Math.random() * 3.5,
          life: 1,
          color: palette[Math.floor(Math.random() * palette.length)]
        };
      });
      if (raf) cancelAnimationFrame(raf);
      function tick() {
        ctx.clearRect(0, 0, innerWidth, innerHeight);
        let alive = 0;
        parts.forEach(p => {
          p.vy += 0.16;
          p.vx *= 0.985;
          p.x += p.vx; p.y += p.vy;
          p.life -= 0.014;
          if (p.life > 0) {
            alive++;
            ctx.globalAlpha = Math.max(p.life, 0);
            ctx.fillStyle = `rgb(${p.color[0]},${p.color[1]},${p.color[2]})`;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
            ctx.fill();
          }
        });
        ctx.globalAlpha = 1;
        raf = alive ? requestAnimationFrame(tick) : 0;
      }
      tick();
    }

    brand.addEventListener("click", () => {
      clicks++;
      clearTimeout(timer);
      timer = setTimeout(() => { clicks = 0; }, 900);
      if (clicks >= 5) {
        clicks = 0;
        burst();
        const toast = $("#toast");
        if (toast) {
          toast.textContent = "彩蛋已解锁 ✦ 祝你求职顺利";
          toast.classList.add("show");
          setTimeout(() => toast.classList.remove("show"), 2600);
        }
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initProgress();
    initCursor();
    initConstellation();
    initTilt();
    initCardSpotlight();
    initHeadingReveal();
    initEasterEgg();
  });
})();
