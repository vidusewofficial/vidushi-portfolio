/**
 * Fills the pages with the content in config.js.
 * Runs before main.js, which starts the template's animations.
 */
(function () {
  "use strict";

  const data = window.PORTFOLIO;
  const profile = data.profile;
  const home = document.body.classList.contains("index-page");
  const $ = (id) => document.getElementById(id);
  const has = (list) => Array.isArray(list) && list.length > 0;

  // el("p", "class", "text" or child elements...) creates an element, skipping empty children
  function el(tag, className, ...children) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    node.append(...children.flat().filter(Boolean));
    return node;
  }
  function link(className, href, ...children) {
    const a = el("a", className, ...children);
    a.href = href;
    if (/^https?:/.test(href)) {
      a.target = "_blank";
      a.rel = "noopener";
    }
    return a;
  }
  function image(className, src, alt) {
    const img = el("img", className);
    img.src = src;
    img.alt = alt || "";
    return img;
  }
  const icon = (name) => {
    const i = el("i", `bi ${name}`);
    i.setAttribute("aria-hidden", "true");
    return i;
  };
  const list = (items, className) => (has(items) ? el("ul", className, items.map((item) => el("li", "", item))) : null);
  const paragraphs = (items) => (items || []).map((text) => el("p", "", text));
  const tags = (items) => list(items, "tags");
  // Shows a section only when it has content
  function section(id, show) {
    const node = $(id);
    if (node && !show) node.remove();
    return Boolean(node && show);
  }

  // ---- Every page: side panel and footer ----
  document.querySelectorAll(".sitename").forEach((node) => { node.textContent = profile.name; });
  const photo = document.querySelector(".header .profile-img img");
  photo.src = profile.photo;
  photo.alt = profile.name;

  const networks = {
    linkedin: ["bi-linkedin", "LinkedIn"], github: ["bi-github", "GitHub"], kaggle: ["bi-bar-chart-fill", "Kaggle"],
    twitter: ["bi-twitter-x", "X"], facebook: ["bi-facebook", "Facebook"], instagram: ["bi-instagram", "Instagram"]
  };
  document.querySelector(".header .social-links").append(...Object.entries(networks)
    .filter(([key]) => profile.social[key])
    .map(([key, [symbol, label]]) => {
      const a = link("", profile.social[key], icon(symbol));
      a.setAttribute("aria-label", label);
      return a;
    }));

  const menu = [
    ["hero", "bi-house", "Home", true],
    ["about", "bi-person", "About", true],
    ["skills", "bi-bar-chart", "Skills", has(data.skills)],
    ["resume", "bi-file-earmark-text", "Resume", true],
    ["portfolio", "bi-images", "Projects", has(data.projects)],
    ["certifications", "bi-award", "Certifications", has(data.certifications)],
    ["services", "bi-hdd-stack", "Services", has(data.services)],
    ["testimonials", "bi-chat-quote", "Testimonials", has(data.testimonials)],
    ["contact", "bi-envelope", "Contact", true]
  ];
  document.querySelector("#navmenu ul").append(...menu.filter((item) => item[3]).map(([id, symbol, label]) => {
    const symbolNode = icon(symbol);
    symbolNode.classList.add("navicon");
    return el("li", "", link(home && id === "hero" ? "active" : "", `${home ? "" : "index.html"}#${id}`, symbolNode, label));
  }));

  // The menu button is an icon in the template, so make it work from a keyboard too
  const toggle = document.querySelector(".header-toggle");
  toggle.tabIndex = 0;
  toggle.setAttribute("role", "button");
  toggle.setAttribute("aria-label", "Menu");
  toggle.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggle.click();
    }
  });

  // ---- Home page ----
  if (home) {
    // Home and about
    $("hero-name").textContent = profile.name;
    const typed = document.querySelector(".typed");
    typed.dataset.typedItems = profile.typed.join(",");
    typed.textContent = profile.typed[0];

    const about = data.about;
    const aboutPhoto = $("about-photo");
    aboutPhoto.src = profile.photo;
    aboutPhoto.alt = profile.name;
    $("about-heading").textContent = about.heading;
    $("about-intro").textContent = about.intro;
    $("about-text").append(...paragraphs(about.text));
    $("about-facts").append(...about.facts.filter((fact) => fact.value).map((fact) =>
      el("li", "col-lg-6", icon("bi-chevron-right"), el("strong", "", `${fact.label}:`), el("span", "", fact.value))));

    // Stats
    if (section("stats", has(data.stats))) {
      $("stats-list").append(...data.stats.map((stat) => {
        const number = el("span", "purecounter", String(stat.number));
        number.dataset.purecounterStart = 0;
        number.dataset.purecounterEnd = stat.number;
        number.dataset.purecounterDuration = 1;
        return el("div", "col-lg-3 col-md-6", el("div", "stats-item", icon(stat.icon), number, el("p", "", el("strong", "", stat.label))));
      }));
    }

    // Skills
    if (section("skills", has(data.skills))) {
      $("skills-list").append(...data.skills.map((group) => {
        const plain = group.items.filter((item) => typeof item === "string");
        const bars = group.items.filter((item) => typeof item !== "string").map((item) => {
          const bar = el("div", "progress-bar");
          bar.setAttribute("role", "progressbar");
          bar.setAttribute("aria-label", item.name);
          bar.setAttribute("aria-valuenow", item.level);
          bar.setAttribute("aria-valuemin", 0);
          bar.setAttribute("aria-valuemax", 100);
          return el("div", "progress",
            el("span", "skill", el("span", "", item.name), el("i", "val", `${item.level}%`)),
            el("div", "progress-bar-wrap", bar));
        });
        return el("div", "col-lg-4 col-md-6",
          el("div", "skill-group",
            el("h3", "", group.category),
            bars,
            tags(plain),
            has(group.next) && el("p", "", `Learning next: ${group.next.join(", ")}`)));
      }));
    }

    // Resume
    const entry = (item) => el("div", "resume-item",
      el("h4", "", item.title),
      item.period && el("h5", "", item.period),
      item.place && el("p", "", el("em", "", item.place)),
      item.text && el("p", "", item.text),
      list(item.points));
    const block = (title, items) => (has(items) ? [el("h3", "resume-title", title), ...items.map(entry)] : []);
    const summary = [
      el("h3", "resume-title", "Summary"),
      el("div", "resume-item", el("h4", "", profile.name), el("p", "", el("em", "", data.about.intro)),
        list([profile.location, profile.phone, profile.email].filter(Boolean)))
    ];
    const education = block("Education", data.education);
    const experience = block("Experience", data.experience);
    $("resume-left").append(...summary, ...(experience.length ? education : []));
    $("resume-right").append(...(experience.length ? experience : education));

    if (data.cv.available) {
      const download = link("cv-button", data.cv.file, icon("bi-download"), " Download CV");
      download.download = "";
      $("cv-area").append(download);
    } else {
      $("cv-area").append(el("p", "cv-soon", icon("bi-clock"), " My CV will be available to download here soon."));
    }

    // Projects and certifications: cards that stack on top of each other as you scroll
    const number = (i) => String(i + 1).padStart(2, "0");
    const gallery = (pictures, name, title) => pictures.map((picture) => {
      const a = link("stack-shot glightbox", picture.file, image("", picture.file, picture.alt));
      a.dataset.gallery = name;
      a.title = title;
      return a;
    });
    function stackCard(i, extraClass, { title, subtitle, actions, media, body }) {
      const card = el("article", `stack-card ${extraClass}`,
        el("header", "stack-head",
          el("span", "stack-num", number(i)),
          el("div", "stack-title", el("h3", "", title), subtitle && el("p", "", subtitle)),
          el("div", "stack-actions", actions)),
        media,
        body);
      card.style.setProperty("--i", i);
      return card;
    }

    if (section("portfolio", has(data.projects))) {
      const slug = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-");
      const categories = [...new Set(data.projects.map((p) => p.category))];
      const stack = $("portfolio-list");
      stack.append(...data.projects.map((p, i) => {
        const details = `portfolio-details.html?project=${encodeURIComponent(p.id)}`;
        const card = stackCard(i, "", {
          title: link("", details, p.title),
          subtitle: [p.category, p.type].filter(Boolean).join(" · "),
          actions: [
            p.demo && link("stack-btn", p.demo, icon("bi-box-arrow-up-right"), " Live demo"),
            p.code && link("stack-btn stack-btn-outline", p.code, icon("bi-github"), " Code")
          ],
          media: has(p.images) && el("div", `stack-media shots-${Math.min(p.images.length, 3)}`,
            gallery(p.images.slice(0, 3), p.id, p.title)),
          body: el("div", "stack-body",
            el("p", "", p.summary, " ", link("stack-more", details, "Read more")),
            tags(p.tags))
        });
        card.dataset.category = slug(p.category);
        return card;
      }));

      const filters = $("portfolio-filters");
      if (categories.length > 1) {
        filters.append(...["All", ...categories].map((name, i) => {
          const button = el("li", i === 0 ? "filter-active" : "", name);
          button.tabIndex = 0;
          button.setAttribute("role", "button");
          button.addEventListener("click", () => {
            filters.querySelector(".filter-active").classList.remove("filter-active");
            button.classList.add("filter-active");
            let shown = 0;
            stack.querySelectorAll(".stack-card").forEach((card) => {
              card.hidden = i !== 0 && card.dataset.category !== slug(name);
              if (!card.hidden) card.style.setProperty("--i", shown++);
            });
            window.dispatchEvent(new Event("scroll"));
          });
          button.addEventListener("keydown", (e) => { if (e.key === "Enter") button.click(); });
          return button;
        }));
      } else {
        filters.remove();
      }
    }

    if (section("certifications", has(data.certifications))) {
      $("certifications-list").append(...data.certifications.map((c, i) => stackCard(i, "stack-cert", {
        title: c.title,
        subtitle: [c.issuer, c.date].filter(Boolean).join(" · "),
        actions: c.verify && link("stack-btn", c.verify, icon("bi-patch-check"), " Verify"),
        media: c.image
          ? el("div", "stack-media shots-1", gallery([{ file: c.image, alt: `Certificate: ${c.title}` }], "certificates", c.title))
          : el("div", "stack-media stack-placeholder", icon("bi-award"))
      })));
    }

    // While a card is being covered by the next one, shrink and dim it a little
    const stacks = [...document.querySelectorAll(".stack")];
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    let queued = false;
    function updateStacks() {
      queued = false;
      stacks.forEach((stack) => {
        const cards = [...stack.querySelectorAll(".stack-card:not([hidden])")];
        cards.forEach((card, k) => {
          const next = cards[k + 1];
          let cover = 0;
          if (next && !calm.matches) {
            const box = card.getBoundingClientRect();
            cover = Math.min(Math.max((box.bottom - next.getBoundingClientRect().top) / box.height, 0), 1);
          }
          card.style.setProperty("--cover", cover.toFixed(3));
        });
      });
    }
    const queue = () => { if (!queued) { queued = true; requestAnimationFrame(updateStacks); } };
    if (stacks.length) {
      window.addEventListener("scroll", queue, { passive: true });
      window.addEventListener("resize", queue);
      queue();
    }

    // Services
    if (section("services", has(data.services))) {
      $("services-list").append(...data.services.map((s) =>
        el("div", "col-lg-4 col-md-6 service-item d-flex",
          el("div", "icon flex-shrink-0", icon(s.icon || "bi-briefcase")),
          el("div", "",
            el("h4", "title", has(s.description)
              ? link("stretched-link", `service-details.html?service=${encodeURIComponent(s.id)}`, s.title) : s.title),
            el("p", "description", s.summary)))));
    }

    // Testimonials
    if (section("testimonials", has(data.testimonials))) {
      $("testimonials-list").append(...data.testimonials.map((t) => {
        const left = icon("bi-quote");
        left.classList.add("quote-icon-left");
        const right = icon("bi-quote");
        right.classList.add("quote-icon-right");
        return el("div", "swiper-slide", el("div", "testimonial-item",
          el("p", "", left, el("span", "", t.quote), right),
          t.photo && image("testimonial-img", t.photo, t.name),
          el("h3", "", t.name), el("h4", "", t.role)));
      }));
    }

    // Contact
    const contact = data.contact;
    $("contact-text").textContent = contact.text;
    const info = (symbol, title, value) => {
      const symbolNode = icon(symbol);
      symbolNode.classList.add("flex-shrink-0");
      return el("div", "info-item d-flex", symbolNode, el("div", "", el("h3", "", title), el("p", "", value)));
    };
    const short = (url) => url.replace(/^https?:\/\/(www\.)?/, "");
    $("contact-info").append(...[
      profile.location && info("bi-geo-alt", "Location", profile.location),
      profile.phone && info("bi-telephone", "Phone", link("", `tel:${profile.phone.replace(/\s/g, "")}`, profile.phone)),
      info("bi-envelope", "Email", link("", `mailto:${profile.email}`, profile.email)),
      profile.social.linkedin && info("bi-linkedin", "LinkedIn", link("", profile.social.linkedin, short(profile.social.linkedin))),
      profile.social.github && info("bi-github", "GitHub", link("", profile.social.github, short(profile.social.github)))
    ].filter(Boolean));
    if (contact.mapEmbed) {
      const map = el("iframe", "contact-map");
      map.src = contact.mapEmbed;
      map.title = "Map";
      map.loading = "lazy";
      $("contact-info").append(map);
    }

    const form = $("contact-form");
    const status = $("form-status");
    if (!contact.formEndpoint) $("form-note").textContent = "This opens your email app with the message ready to send.";
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const values = new FormData(form);
      if (!contact.formEndpoint) {
        const body = `${values.get("message")}\n\n${values.get("name")}\n${values.get("email")}`;
        location.href = `mailto:${profile.email}?subject=${encodeURIComponent(values.get("subject"))}&body=${encodeURIComponent(body)}`;
        return;
      }
      const button = form.querySelector("button");
      button.disabled = true;
      status.textContent = "Sending...";
      try {
        const reply = await fetch(contact.formEndpoint, { method: "POST", body: values, headers: { Accept: "application/json" } });
        if (!reply.ok) throw new Error(reply.status);
        form.reset();
        status.textContent = "Your message has been sent. Thank you!";
      } catch {
        status.textContent = `Your message could not be sent. Please email ${profile.email} instead.`;
      }
      button.disabled = false;
    });
  }

  // ---- Details pages ----
  const query = new URLSearchParams(location.search);
  function pageTitle(text) {
    document.title = `${text} | ${profile.name}`;
    $("page-heading").textContent = text;
    $("page-current").textContent = text;
  }
  const missing = (what) => el("div", "col-12", el("p", "", `This ${what} could not be found. `), link("", "index.html", "Back to the home page"));

  const projectPage = $("project-page");
  if (projectPage) {
    const p = data.projects.find((item) => item.id === query.get("project"));
    if (!p) {
      pageTitle("Project");
      projectPage.replaceChildren(missing("project"));
    } else {
      pageTitle(p.title);
      if (has(p.images)) {
        $("project-slides").append(...p.images.map((picture) => el("div", "swiper-slide", image("", picture.file, picture.alt))));
      } else {
        projectPage.querySelector(".swiper").remove();
      }
      const row = (label, value) => value && el("li", "", el("strong", "", label), ": ", value);
      $("project-info").append(...[
        row("Category", p.category),
        row("Type", p.type),
        row("Date", p.date),
        row("Technologies", p.tags.join(", ")),
        row("Code", p.code && link("", p.code, "View on GitHub")),
        row("Live demo", p.demo && link("", p.demo, "Open the project"))
      ].filter(Boolean));
      $("project-description").append(el("h2", "", `About ${p.title}`), ...paragraphs(p.description));
    }
  }

  const servicePage = $("service-page");
  if (servicePage) {
    const s = data.services.find((item) => item.id === query.get("service"));
    if (!s) {
      pageTitle("Service");
      servicePage.replaceChildren(missing("service"));
    } else {
      pageTitle(s.title);
      $("service-links").append(...data.services.filter((item) => has(item.description)).map((item) =>
        link(item === s ? "active" : "", `service-details.html?service=${encodeURIComponent(item.id)}`, item.title)));
      $("service-text").append(...[
        s.image && image("img-fluid services-img", s.image, ""),
        el("h3", "", s.title),
        ...paragraphs(s.description),
        has(s.points) && el("ul", "", s.points.map((point) => el("li", "", icon("bi-check-circle"), el("span", "", point))))
      ].filter(Boolean));
    }
  }
})();
