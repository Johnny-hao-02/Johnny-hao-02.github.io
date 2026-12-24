(() => {
  "use strict";
  const page = document.body.dataset.page;
  const root = document.body.dataset.root;
  const host = id => document.getElementById(id);
  const s = window.SITE;
  const clean = value => typeof value === "string" ? value.trim() : "";
  const texts = value => Array.isArray(value) ? value.map(clean).filter(Boolean) : [];
  const rows = (value, fields) => Array.isArray(value)
    ? value.filter(item => item && typeof item === "object" && fields.some(key => clean(item[key])))
    : [];
  const create = (tag, text = "", css = "") => {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (css) node.className = css;
    return node;
  };
  const local = value => /^(https?:|mailto:)/i.test(value) ? value : root + value;
  const anchor = (label, href, css = "") => {
    const a = create("a", label, css);
    a.href = href;
    return a;
  };
  const appendText = (parent, tag, value, css = "") => {
    if (clean(value)) parent.append(create(tag, clean(value), css));
  };
  const navItems = [
    ["home", "Home", "About me"], ["research", "Publications", "Publications"],
    ["blog", "Blog", "Blog"], ["cv", "Curriculum Vitae", "Curriculum Vitae"],
    ["more", "More", "More about me"]
  ];
  const pageURL = key => root + (key === "home" ? "" : key + "/")
    + (location.protocol === "file:" ? "index.html" : "");

  // If content.js contains a syntax error, site.js can still give a clear diagnosis.
  if (!s || typeof s !== "object") {
    host("main").append(create("p", "Unable to load content.js. Please check its quotation marks, commas, and closing braces."));
    console.error("content.js did not define window.SITE.");
    return;
  }
  if (!navItems.some(([key]) => key === page)) return;

  const publications = rows(s.publications, ["title", "authors", "venue", "doi", "paper", "code"]);
  const projects = rows(s.projects, ["title", "status", "description"]);
  const notes = Array.isArray(s.notes) ? s.notes.filter(n =>
    n && typeof n === "object" && (clean(n.title) || clean(n.label) || clean(n.summary) || texts(n.paragraphs).length)
  ) : [];
  const education = rows(s.education, ["school", "degree", "place", "dates"]);
  const experience = rows(s.experience, ["title", "dates", "description"]);
  const skills = texts(s.skills);
  const interests = texts(s.interests);
  const more = rows(s.more, ["title", "text"]);
  const name = clean(s.name) || "Academic Homepage";
  const cvPDF = clean(s.cvPDF);
  const title = navItems.find(([key]) => key === page)[2];

  // Common navigation and personal profile, generated from content.js.
  document.title = title + " - " + name;
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute("content", [name, clean(s.subtitle), texts(s.about)[0]].filter(Boolean).join(" — "));
  const nav = create("nav", "", "nav-inner");
  nav.setAttribute("aria-label", "Primary navigation");
  nav.append(anchor(name, pageURL("home"), "brand"));
  const navList = create("ul", "", "nav-list");
  for (const [key, label] of navItems) {
    const li = create("li");
    const a = anchor(label, key === "cv" && cvPDF ? local(cvPDF) : pageURL(key));
    if (key === page) a.setAttribute("aria-current", "page");
    li.append(a);
    navList.append(li);
  }
  nav.append(navList);
  host("header").append(nav);

  const profile = host("profile");
  const initials = name.split(/\s+/).map(word => word[0]).slice(0,2).join("");
  const portrait = create("div", initials, "portrait");
  portrait.setAttribute("aria-label", name);
  if (clean(s.profileImage)) {
    const img = create("img");
    img.alt = name;
    img.onerror = () => { portrait.textContent = initials; };
    portrait.replaceChildren(img);
    img.src = local(clean(s.profileImage));
  }
  profile.append(portrait, create("h2", name));
  appendText(profile, "p", s.subtitle, "subtitle");
  const info = create("ul", "", "profile-list");
  function infoItem(symbol, value, href = "") {
    if (!clean(value)) return;
    const li = create("li");
    const icon = create("span", symbol, "profile-key");
    icon.setAttribute("aria-hidden", "true");
    li.append(icon, href ? anchor(clean(value), href) : create("span", clean(value)));
    info.append(li);
  }
  infoItem("⌖", s.location);
  infoItem("▣", s.institution);
  if (clean(s.email)) infoItem("@", "Email", "mailto:" + clean(s.email));
  if (s.links && typeof s.links === "object") {
    for (const [label, url] of Object.entries(s.links)) {
      if (clean(label) && clean(url)) infoItem("↗", label, local(clean(url)));
    }
  }
  if (info.childElementCount) profile.append(info);

  const main = host("main");
  main.append(create("h1", title));
  const heading = label => main.append(create("h2", label));
  const paragraphs = (parent, values) => texts(values).forEach(value => parent.append(create("p", value)));
  const bullets = items => {
    if (!items.length) return;
    const ul = create("ul");
    items.forEach(item => ul.append(create("li", item)));
    main.append(ul);
  };
  function showProjects(label) {
    if (!projects.length) return;
    heading(label);
    for (const item of projects) {
      const a = create("article", "", "entry");
      appendText(a, "h3", item.title);
      appendText(a, "p", item.status, "meta");
      appendText(a, "p", item.description);
      main.append(a);
    }
  }
  // Only nonempty content is rendered; missing/commented-out fields are safe.
  if (page === "home") {
    paragraphs(main, s.about);
    if (clean(s.researchIntro) || interests.length) {
      heading("Research Interests");
      appendText(main, "p", s.researchIntro);
      bullets(interests);
    }
  } else if (page === "research") {
    if (!publications.length) appendText(main, "p", s.publicationEmpty);
    for (const item of publications) {
      const a = create("article", "", "entry");
      if (clean(item.title)) {
        const h = create("h3");
        h.append(clean(item.doi) ? anchor(clean(item.title), local(clean(item.doi))) : document.createTextNode(clean(item.title)));
        a.append(h);
      }
      appendText(a, "p", item.authors);
      appendText(a, "p", item.venue, "meta");
      const links = create("div", "", "entry-links");
      for (const [label, value] of [["DOI", item.doi], ["Paper", item.paper], ["Code", item.code]]) {
        if (clean(value)) links.append(anchor(label, local(clean(value))));
      }
      if (links.childElementCount) a.append(links);
      main.append(a);
    }
    showProjects("Research Projects");
  } else if (page === "blog") {
    if (notes.length) heading("Research Notes");
    for (const item of notes) {
      const detail = create("details", "", "note");
      const summary = create("summary");
      appendText(summary, "p", item.label, "meta");
      summary.append(create("h3", clean(item.title) || "Research note"));
      appendText(summary, "p", item.summary, "summary");
      const body = create("div", "", "note-text");
      paragraphs(body, item.paragraphs);
      detail.append(summary);
      if (body.childElementCount) detail.append(body);
      main.append(detail);
    }
  } else if (page === "cv") {
    if (cvPDF || education.length || projects.length || experience.length || skills.length) {
      const tools = create("div", "", "cv-tools");
      if (cvPDF) tools.append(anchor("Download PDF", local(cvPDF), "small-button"));
      const print = create("button", "Print / Save as PDF", "small-button");
      print.type = "button";
      print.addEventListener("click", () => window.print());
      tools.append(print);
      main.append(tools);
    }
    if (education.length) {
      heading("Education");
      for (const item of education) {
        const row = create("article", "", "row-entry");
        const desc = create("div");
        appendText(desc, "h3", item.school);
        appendText(desc, "p", item.degree);
        appendText(desc, "p", item.place, "meta");
        row.append(desc);
        appendText(row, "div", item.dates, "dates");
        main.append(row);
      }
    }
    showProjects("Research Experience");
    if (experience.length) {
      heading("Professional Experience");
      for (const item of experience) {
        const a = create("article", "", "entry");
        appendText(a, "h3", item.title);
        appendText(a, "p", item.dates, "meta");
        appendText(a, "p", item.description);
        main.append(a);
      }
    }
    if (skills.length) {
      heading("Technical Skills");
      bullets(skills);
    }
  } else if (page === "more") {
    for (const item of more) {
      if (clean(item.title)) heading(clean(item.title));
      appendText(main, "p", item.text);
    }
    appendText(main, "p", s.moreClosing);
  }
  const footer = create("div", "", "footer-inner");
  const updated = clean(s.updated);
  const year = /^\d{4}/.test(updated) ? updated.slice(0,4) : String(new Date().getFullYear());
  footer.append(create("p", "© " + year + " " + name));
  if (updated) footer.append(create("p", "Last updated: " + updated));
  host("footer").append(footer);
})();
