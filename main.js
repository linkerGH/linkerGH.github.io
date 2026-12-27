/* ===== 工具函数 ===== */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

let toastTimer = null;
function showToast(msg) {
  const el = $("#toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
}

async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    showToast("邮箱已复制：" + text);
  } catch (e) {
    showToast("复制失败，请手动复制：" + text);
  }
}

function handleExampleLink(e, href) {
  if (!href || href === "#") {
    e.preventDefault();
    showToast("这是示例链接，请在 data.js 里替换成你的真实地址");
  }
}

/* ===== 状态 ===== */
const state = {
  skillCategory: "全部",
  projectCategory: "全部",
  keyword: ""
};

/* ===== 主题 ===== */
function initTheme() {
  const saved = localStorage.getItem("portfolio-theme");
  const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
  const theme = saved || (prefersLight ? "light" : "dark");
  document.documentElement.setAttribute("data-theme", theme);
  $("#themeToggle").addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("portfolio-theme", next);
  });
}

/* ===== 渲染个人信息 ===== */
function renderProfile() {
  const p = SITE_DATA.profile;
  document.title = p.name + " · " + p.role;
  $("#brandMark").textContent = p.initials;
  $("#brandName").textContent = p.name;
  $("#availability").textContent = p.availability;
  $("#heroName").innerHTML = "";
  $("#heroName").appendChild(document.createTextNode(p.name));
  const dot = document.createElement("span");
  dot.className = "accent";
  dot.textContent = ".";
  $("#heroName").appendChild(dot);
  $("#heroRole").textContent = p.role;
  $("#heroTagline").textContent = p.tagline;
  $("#heroLocation").textContent = p.location;
  $("#terminalName").textContent = '"' + p.name + '"';
  $("#terminalProjects").textContent = SITE_DATA.projects.length;
  $("#aboutIntro").textContent = p.intro;
  $("#footerText").textContent = "© " + new Date().getFullYear() + " " + p.name;

  $("#heroRoleTags").innerHTML = p.targetRoles.map(r => `<span class="pill">${r}</span>`).join("");
  $("#aboutRoles").innerHTML = p.targetRoles.map(r => `<span class="pill">${r}</span>`).join("");
  $("#aboutMeta").innerHTML = [
    ...(p.education ? [`<span class="meta-chip">${p.education}</span>`] : []),
    `<span class="meta-chip">地点 · ${p.location}</span>`,
    `<span class="meta-chip">邮箱 · ${p.email}</span>`,
    `<span class="meta-chip">状态 · ${p.availability}</span>`
  ].join("");

  const resume = $("#resumeLink");
  resume.href = p.links.resume || "#";
  resume.addEventListener("click", e => handleExampleLink(e, p.links.resume));

  const socials = [
    { label: "GitHub", href: p.links.github },
    { label: "博客", href: p.links.blog },
    { label: "LinkedIn", href: p.links.linkedin },
    { label: "邮箱 " + p.email, href: "mailto:" + p.email }
  ].filter(s => s.href);
  $("#socialLinks").innerHTML = socials.map(s =>
    `<a href="${s.href}" target="_blank" rel="noopener">${s.label}</a>`
  ).join("");

  ["#copyEmailHero", "#copyEmailContact"].forEach(sel => {
    $(sel).addEventListener("click", () => copyText(p.email));
  });
}

/* ===== 统计数字 ===== */
function renderStats() {
  $("#statsBar").innerHTML = SITE_DATA.stats.map(s => `
    <div class="stat-item">
      <div class="stat-value" data-target="${s.value}" data-suffix="${s.suffix}">0${s.suffix}</div>
      <div class="stat-label">${s.label}</div>
    </div>
  `).join("");
}

function animateStats() {
  $$(".stat-value").forEach(el => {
    const target = Number(el.dataset.target);
    const suffix = el.dataset.suffix || "";
    const start = performance.now();
    const duration = 1100;
    function tick(now) {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (t < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  });
}

/* ===== 技术栈 ===== */
function renderSkillFilters() {
  const cats = ["全部", ...new Set(SITE_DATA.skills.map(s => s.category))];
  $("#skillFilters").innerHTML = cats.map(c =>
    `<button class="filter-btn${c === state.skillCategory ? " active" : ""}" type="button" role="tab" aria-selected="${c === state.skillCategory}" data-skill-cat="${c}">${c}</button>`
  ).join("");
  $$("#skillFilters .filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      state.skillCategory = btn.dataset.skillCat;
      renderSkillFilters();
      renderSkills();
    });
  });
}

function renderSkills() {
  const items = SITE_DATA.skills.filter(s =>
    state.skillCategory === "全部" || s.category === state.skillCategory
  );
  $("#skillsGrid").innerHTML = items.map(s => `
    <div class="skill-card">
      <div class="skill-top">
        <div class="skill-badge">${s.short}</div>
        <div>
          <div class="skill-name">${s.name}</div>
          <div class="skill-note">${s.note}</div>
        </div>
      </div>
      <div class="skill-level"><div class="skill-fill" data-level="${s.level}"></div></div>
    </div>
  `).join("");
  requestAnimationFrame(() => {
    $$(".skill-fill").forEach(el => { el.style.width = el.dataset.level + "%"; });
  });
}

/* ===== 项目 ===== */
function renderProjectFilters() {
  const cats = ["全部", ...new Set(SITE_DATA.projects.map(p => p.category))];
  $("#projectFilters").innerHTML = cats.map(c =>
    `<button class="filter-btn${c === state.projectCategory ? " active" : ""}" type="button" role="tab" aria-selected="${c === state.projectCategory}" data-project-cat="${c}">${c}</button>`
  ).join("");
  $$("#projectFilters .filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      state.projectCategory = btn.dataset.projectCat;
      renderProjectFilters();
      renderProjects();
    });
  });
}

function renderProjects() {
  const kw = state.keyword.trim().toLowerCase();
  const items = SITE_DATA.projects.filter(p => {
    const catOk = state.projectCategory === "全部" || p.category === state.projectCategory;
    const kwOk = !kw || [p.title, p.summary, p.category, ...p.tags]
      .join(" ").toLowerCase().includes(kw);
    return catOk && kwOk;
  });

  $("#projectEmpty").hidden = items.length > 0;
  $("#projectsGrid").innerHTML = items.map((p, i) => `
    <article class="project-card" data-project-id="${p.id}" tabindex="0" role="button" aria-label="查看 ${p.title} 详情">
      <div class="project-cover cover-${p.cover}">
        <span class="cover-tag">${p.category}</span>
        <span class="cover-index">${String(i + 1).padStart(2, "0")}</span>
      </div>
      <div class="project-body">
        <div class="project-title-row">
          <h3 class="project-title">${p.title}</h3>
          <span class="project-year">${p.year}</span>
        </div>
        <p class="project-summary">${p.summary}</p>
        <div class="tag-row">${p.tags.slice(0, 4).map(t => `<span class="tech-tag">${t}</span>`).join("")}</div>
        <div class="project-action">
          <span>查看详情 →</span>
          ${p.links.repo && p.links.repo !== "#" ? `<a class="repo-link" href="${p.links.repo}" target="_blank" rel="noopener" data-repo-link>源码 ↗</a>` : ""}
        </div>
      </div>
    </article>
  `).join("");

  $$(".project-card").forEach(card => {
    card.addEventListener("click", e => {
      if (e.target.closest("[data-repo-link]")) return;
      openProjectModal(card.dataset.projectId);
    });
    card.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openProjectModal(card.dataset.projectId);
      }
    });
  });
}

/* ===== 项目详情弹窗 ===== */
let lastFocused = null;
function openProjectModal(id) {
  const p = SITE_DATA.projects.find(x => x.id === id);
  if (!p) return;
  lastFocused = document.activeElement;
  const cover = $("#modalCover");
  cover.className = "modal-cover cover-" + p.cover;
  $("#modalMeta").textContent = p.category + " · " + p.year;
  $("#modalTitle").textContent = p.title;
  $("#modalSummary").textContent = p.summary;
  $("#modalTags").innerHTML = p.tags.map(t => `<span class="pill">${t}</span>`).join("");
  $("#modalHighlights").innerHTML = p.highlights.map(h => `<li>${h}</li>`).join("");
  $("#modalChallenge").textContent = p.challenge;
  $("#modalOutcome").textContent = p.outcome;

  const links = [];
  if (p.links.demo) links.push(`<a class="btn btn-primary btn-sm" href="${p.links.demo}" target="_blank" rel="noopener" data-example-link>在线演示 ↗</a>`);
  if (p.links.repo) links.push(`<a class="btn btn-ghost btn-sm" href="${p.links.repo}" target="_blank" rel="noopener" data-example-link>查看源码 ↗</a>`);
  $("#modalLinks").innerHTML = links.join("");
  $$("#modalLinks [data-example-link]").forEach(a =>
    a.addEventListener("click", e => handleExampleLink(e, a.getAttribute("href")))
  );

  $("#projectModal").hidden = false;
  document.body.style.overflow = "hidden";
  $(".modal-close").focus();
}

function closeProjectModal() {
  $("#projectModal").hidden = true;
  document.body.style.overflow = "";
  if (lastFocused) lastFocused.focus();
}

function initModal() {
  $$("[data-close-modal]").forEach(el => el.addEventListener("click", closeProjectModal));
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && !$("#projectModal").hidden) closeProjectModal();
  });
}

/* ===== 经历 ===== */
function renderTimeline() {
  $("#timelineList").innerHTML = SITE_DATA.timeline.map(t => `
    <div class="timeline-item reveal">
      <div class="timeline-period">${t.period}</div>
      <h3 class="timeline-title">${t.title}</h3>
      <p class="timeline-desc">${t.desc}</p>
    </div>
  `).join("");
}

/* ===== 滚动相关交互 ===== */
function initScrollEffects() {
  const reveals = $$(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          if (entry.target.id === "statsBar") animateStats();
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(el => io.observe(el));

    const navObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        $$(".nav-links a").forEach(a =>
          a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id)
        );
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    ["about", "skills", "projects", "timeline", "contact"].forEach(id => {
      const el = document.getElementById(id);
      if (el) navObserver.observe(el);
    });
  } else {
    reveals.forEach(el => el.classList.add("visible"));
    animateStats();
  }

  const toTop = $("#toTop");
  window.addEventListener("scroll", () => {
    toTop.classList.toggle("show", window.scrollY > 480);
  }, { passive: true });
  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

/* ===== 移动端菜单 ===== */
function initMenu() {
  const btn = $("#menuToggle");
  const links = $("#navLinks");
  btn.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(open));
  });
  $$("#navLinks a").forEach(a => a.addEventListener("click", () => {
    links.classList.remove("open");
    btn.setAttribute("aria-expanded", "false");
  }));
}

/* ===== 打字机 ===== */
function initTypewriter() {
  const words = ["React", "TypeScript", "Node.js", "Go", "Vue 3"];
  const el = $("#typewriter");
  let wi = 0, ci = 0, deleting = false;
  function step() {
    const word = words[wi];
    ci += deleting ? -1 : 1;
    el.textContent = '"' + word.slice(0, ci) + '"';
    let delay = deleting ? 60 : 120;
    if (!deleting && ci === word.length) { deleting = true; delay = 1600; }
    else if (deleting && ci === 0) { deleting = false; wi = (wi + 1) % words.length; delay = 300; }
    setTimeout(step, delay);
  }
  setTimeout(step, 600);
}

/* ===== 启动 ===== */
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  renderProfile();
  renderStats();
  renderSkillFilters();
  renderSkills();
  renderProjectFilters();
  renderProjects();
  renderTimeline();
  initModal();
  initMenu();
  initScrollEffects();
  initTypewriter();

  $("#projectSearch").addEventListener("input", e => {
    state.keyword = e.target.value;
    renderProjects();
  });
});
