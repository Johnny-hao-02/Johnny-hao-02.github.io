// Optional maintenance: node build-static.cjs
// This rebuilds no-JavaScript HTML from content.js, using the same renderer as the live site.
// It is not needed for normal browsing or GitHub Pages deployment.
// Run it after changing personal information so that fallback/SEO text is also current.
"use strict";
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const assert = require("node:assert/strict");
const dir = __dirname;
const read = f => fs.readFileSync(path.join(dir,f),"utf8");
const esc = s => String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
class Node {
  constructor(tag) { this.tag=tag; this.children=[]; this.attrs={}; }
  append(...children) { this.children.push(...children); }
  replaceChildren(...children) { this.children=[...children]; }
  setAttribute(key,value) { this.attrs[key]=value; }
  set textContent(t) { this.children=[String(t)]; }
  set className(t) { this.attrs.class=t; }
  set href(t) { this.attrs.href=t; }
  set src(t) { this.attrs.src=t; }
  set alt(t) { this.attrs.alt=t; }
  set type(t) { this.attrs.type=t; }
  addEventListener() {}
  get childElementCount() { return this.children.filter(x=>x instanceof Node).length; }
}
function html(n) {
  if (typeof n==="string") return esc(n);
  if (n.tag===null) return n.children.map(html).join("");
  // The print button needs JS, so replace it with instructions in the static version.
  if (n.tag==="button") return '<p class="meta">Use your browser’s Print command to save a PDF.</p>';
  const attrs=Object.entries(n.attrs).map(([k,v])=>` ${k}="${esc(v)}"`).join("");
  if (n.tag==="img") return `<img${attrs}>`;
  return `<${n.tag}${attrs}>${n.children.map(html).join("")}</${n.tag}>`;
}
const pages = {home:"About me", research:"Publications", blog:"Blog", cv:"Curriculum Vitae", more:"More about me"};
for (const [page,title] of Object.entries(pages)) {
  const root = page==="home" ? "./" : "../";
  const idNodes=Object.fromEntries(["header","profile","main","footer"].map(k=>[k,new Node(null)]));
  const document={body:{dataset:{page,root}},createElement:t=>new Node(t),
    createTextNode:t=>String(t),createDocumentFragment:()=>new Node(null),
    getElementById:id=>idNodes[id]};
  const warnings=[];
  const context=vm.createContext({window:{},document,location:{protocol:"file:"},console:{warn:(...args)=>warnings.push(args)}});
  vm.runInContext(read("content.js"),context,{filename:"content.js"});
  vm.runInContext(read("assets/site.js"),context,{filename:"site.js"});
  assert.equal(warnings.length,0,"Renderer warning: "+warnings.map(w=>w.join(" ")).join("; "));
  for(const id of Object.keys(idNodes)) assert(idNodes[id].children.length>0,"Empty section: "+id);
  const file=page==="home"?"index.html":page+"/index.html";
  const s=context.window.SITE;
  const out=`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${esc(s.name+" — "+s.subtitle+". "+s.interests.join("; "))}">
  <title>${esc(title+" - "+s.name)}</title>
  <link rel="stylesheet" href="${root}assets/style.css">
  <script defer src="${root}content.js"></script>
  <script defer src="${root}assets/site.js?v=2"></script>
</head>
<body data-page="${page}" data-root="${root}">
  <a href="#main" class="skip">Skip to content</a>
  <header class="masthead" id="header">${html(idNodes.header)}</header>
  <div class="site-layout">
    <aside class="profile" id="profile" aria-label="Author profile">${html(idNodes.profile)}</aside>
    <main id="main" tabindex="-1">${html(idNodes.main)}</main>
  </div>
  <footer class="site-footer" id="footer">${html(idNodes.footer)}</footer>
</body>
</html>
`;
  fs.writeFileSync(path.join(dir,file),out);
  console.log("Generated",file);
}
