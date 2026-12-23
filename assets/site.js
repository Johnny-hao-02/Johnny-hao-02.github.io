(() => {
  "use strict";
  const s = window.SITE, page = document.body.dataset.page, root = document.body.dataset.root;
  // Build all sections off-screen first. Do not remove the static HTML until
  // every section has rendered successfully.
  if (!s || !page || !root) {
    console.warn("Website configuration did not load; showing static HTML.");
    return;
  }
  const sectionIds = ["header", "profile", "main", "footer"];
  const rendered = Object.fromEntries(sectionIds.map(id => [id, document.createDocumentFragment()]));
  const $ = id => rendered[id];
  try {
  const el = (tag, content = "", className = "") => {
    const n = document.createElement(tag);
    if (content) n.textContent = content;
    if (className) n.className = className;
    return n;
  };
  function link(label, href, cls="") {
    const a = el("a", label, cls);
    a.href = href;
    return a;
  }
  const local = p => /^(https?:|mailto:)/i.test(p) ? p : root + p;
  const pageURL = p => root + (p === "home" ? "" : p + "/") + (location.protocol === "file:" ? "index.html" : "");
  const menu = [
    ["home", "Home"], ["research", "Publications"], ["blog", "Blog"],
    ["cv", "Curriculum Vitae"], ["more", "More"]
  ];
  const titles = {home:"About me", research:"Publications", blog:"Blog", cv:"Curriculum Vitae", more:"More about me"};
  document.title = titles[page] + " - " + s.name;
  const nav = el("nav", "", "nav-inner");
  nav.setAttribute("aria-label","Primary navigation");
  nav.append(link(s.name,pageURL("home"),"brand"));
  const navList = el("ul","","nav-list");
  menu.forEach(([p, label]) => {
    const item = el("li");
    const a = link(label, p === "cv" && s.cvPDF ? local(s.cvPDF) : pageURL(p));
    if (page === p) a.setAttribute("aria-current", "page");
    item.append(a); navList.append(item);
  });
  nav.append(navList); $("header").append(nav);

  const icons = {pin:"⌖",school:"▣",email:"@",web:"↗"};
  const profile = $("profile");
  const initials = s.name.trim().split(/\s+/).filter(Boolean).map(x => x[0]).slice(0,2).join("");
  const portrait = el("div",initials,"portrait");
  portrait.setAttribute("aria-label",s.name);
  if (s.profileImage) {
    const img = el("img");
    img.alt = s.name;
    img.onerror = () => portrait.textContent = initials;
    portrait.replaceChildren(img);
    img.src = local(s.profileImage);
  }
  profile.append(portrait,el("h2",s.name),el("p",s.subtitle,"subtitle"));
  const info = el("ul","","profile-list");
  function infoItem(symbol,value,href) {
    if (!value) return;
    const li = el("li");
    const i = el("span",symbol,"profile-key"); i.setAttribute("aria-hidden","true");
    li.append(i,href ? link(value,href) : el("span",value));
    info.append(li);
  }
  infoItem(icons.pin,s.location);
  infoItem(icons.school,s.institution);
  if(s.email) infoItem(icons.email,"Email","mailto:"+s.email);
  Object.entries(s.links).forEach(([label,url]) => {if(url) infoItem(icons.web,label,local(url));});
  profile.append(info);

  const main = $("main"); main.append(el("h1",titles[page]));
  const heading = t => main.append(el("h2",t));
  const paras = arr => arr.forEach(t => main.append(el("p",t)));
  function bullets(arr) {
    const list = el("ul");
    arr.forEach(x => list.append(el("li",x)));
    main.append(list);
  }
  function projects(items) {
    items.forEach(p => {
      const a = el("article","","entry");
      a.append(el("h3",p.title),el("p",p.status,"meta"),el("p",p.description));
      main.append(a);
    });
  }
  function contact() {
    if (!s.email) return;
    heading("Contact");
    const p = el("p");
    p.append(document.createTextNode("Email: "),link(s.email,"mailto:"+s.email)); main.append(p);
  }
  if (page === "home") {
    paras(s.about);
    heading("Research Interests");
    paras([s.researchIntro]);
    bullets(s.interests);
    contact();
  } else if (page === "research") {
    if (s.publications.length === 0) paras([s.publicationEmpty]);
    else s.publications.forEach(p => {
      const a = el("article","","entry");
      const h = el("h3");
      h.append(p.doi ? link(p.title,p.doi) : document.createTextNode(p.title));
      a.append(h,el("p",p.authors),el("p",p.venue,"meta"));
      const links = el("div","","entry-links");
      [["DOI",p.doi],["Paper",p.paper],["Code",p.code]].forEach(([t,v])=>{if(v)links.append(link(t,local(v)));});
      if(links.childElementCount) a.append(links);
      main.append(a);
    });
    heading("Research Projects"); projects(s.projects);
  } else if (page === "blog") {
    heading("Research Notes");
    s.notes.forEach(n => {
      const d = el("details","","note"), summary = el("summary");
      summary.append(el("p",n.label,"meta"),el("h3",n.title),el("p",n.summary,"summary"));
      const body = el("div","","note-text");
      n.paragraphs.forEach(p => body.append(el("p",p)));
      d.append(summary,body); main.append(d);
    });
  } else if (page === "cv") {
    const intro = el("p",s.name+(s.email ? " · "+s.email : ""));
    main.append(intro);
    const tools = el("div","","cv-tools");
    if(s.cvPDF) tools.append(link("Download PDF", local(s.cvPDF), "small-button"));
    const print = el("button","Print / Save as PDF","small-button");
    print.type = "button"; print.addEventListener("click",()=>window.print()); tools.append(print);
    main.append(tools);
    heading("Education");
    s.education.forEach(item => {
      const row = el("article","","row-entry"), desc = el("div");
      desc.append(el("h3",item.school),el("p",item.degree),el("p",item.place,"meta"));
      row.append(desc,el("div",item.dates,"dates")); main.append(row);
    });
    heading("Research Experience"); projects(s.projects);
    if(s.experience.length) {
      heading("Professional Experience");
      s.experience.forEach(item => {
        const row = el("article","","entry");
        row.append(el("h3",item.title),el("p",item.dates,"meta"),el("p",item.description)); main.append(row);
      });
    }
    heading("Technical Skills"); bullets(s.skills);
  } else if (page === "more") {
    s.more.forEach(item => {heading(item.title); paras([item.text]);});
    paras([s.moreClosing]);
    contact();
  }
  const footer = el("div","","footer-inner");
  footer.append(el("p","© "+(s.updated||"2026").slice(0,4)+" "+s.name),el("p",s.updated?"Last updated: "+s.updated:""));
  $("footer").append(footer);

  // Atomic with respect to rendering: errors above never blank any section.
  const targets = sectionIds.map(id => document.getElementById(id));
  if (targets.some(target => !target)) throw new Error("Missing page section.");
  sectionIds.forEach((id, index) => targets[index].replaceChildren(rendered[id]));
  } catch (error) {
    console.warn("Page update failed; showing the static fallback:", error);
  }
})();
