(function(){
  var S = window.SITE || {};
  var $ = function(s, r){ return (r || document).querySelector(s); };
  var $$ = function(s, r){ return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function(t){ return String(t).replace(/[&<>"]/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]; }); };
  var catNames = { web:"Web", database:"Database", mobile:"Mobile", automation:"Automation", data:"Data" };

  /* ---------- menu ---------- */
  var btn = $("#menuBtn"), links = $("#links");
  if(btn && links){
    btn.addEventListener("click", function(){ var o = links.classList.toggle("open"); btn.setAttribute("aria-expanded", o); });
    var closeMenu = function(){ links.classList.remove("open"); btn.setAttribute("aria-expanded","false"); };
    links.addEventListener("click", function(e){ if(e.target.tagName === "A") closeMenu(); });
    /* touching or clicking anywhere outside the menu closes it; so does scrolling or Escape */
    ["touchstart", "mousedown"].forEach(function(ev){
      document.addEventListener(ev, function(e){
        if(links.classList.contains("open") && !links.contains(e.target) && !btn.contains(e.target)) closeMenu();
      }, { passive:true });
    });
    window.addEventListener("scroll", function(){ if(links.classList.contains("open")) closeMenu(); }, { passive:true });
    document.addEventListener("keydown", function(e){ if(e.key === "Escape") closeMenu(); });
  }

  /* ---------- skill bars ---------- */
  function bar(item, first){
    var d = document.createElement("div"); d.className = "bar" + (first ? " top1" : "");
    d.innerHTML = '<div class="top"><span class="name"><span class="ico">' + esc(item[2]) + '</span>' + esc(item[0]) +
      (first ? '<span class="badge">Strongest</span>' : '') + '</span><span class="pct">' + item[1] + '%</span></div>' +
      '<div class="track" role="progressbar" aria-valuenow="' + item[1] + '" aria-valuemin="0" aria-valuemax="100" aria-label="' + esc(item[0]) + '"><div class="fill" style="width:' + item[1] + '%"></div></div>';
    return d;
  }
  $$("[data-render='languages']").forEach(function(el){
    var lim = +el.getAttribute("data-limit") || S.languages.length, fbar = $("#langFilters"), cur = "All";
    function draw(){
      el.innerHTML = "";
      var list = S.languages.filter(function(l){ return cur === "All" || (S.langCats[l[0]] || []).indexOf(cur) >= 0; }).slice(0, lim);
      list.forEach(function(l, i){ el.appendChild(bar(l, i === 0 && cur === "All" && el.hasAttribute("data-first"))); });
    }
    if(fbar){
      var cats = ["All", "Backend", "Web", "Mobile", "Systems", "Data"];
      fbar.innerHTML = cats.map(function(c, i){ return '<button class="fbtn" type="button" data-f="' + c + '" aria-pressed="' + (i === 0) + '">' + c + '</button>'; }).join("");
      fbar.addEventListener("click", function(e){
        var b = e.target.closest("button"); if(!b) return;
        cur = b.getAttribute("data-f");
        $$("button", fbar).forEach(function(x){ x.setAttribute("aria-pressed", x === b); });
        draw();
      });
    }
    draw();
  });
  $$("[data-render='databases-one']").forEach(function(el){
    var b = bar(S.databases[0], false); b.querySelector(".badge") || (b.querySelector(".name").insertAdjacentHTML("beforeend", '<span class="badge" style="background:#e8f0fe;color:#1e6fe0">Best database</span>')); el.appendChild(b);
  });
  $$("[data-render='databases']").forEach(function(el){
    S.databases.forEach(function(l){ el.appendChild(bar(l, false)); });
  });

  /* ---------- projects ---------- */
  function projCard(p){
    var idx = S.projects.indexOf(p);
    return '<article class="card clickable" data-proj="' + idx + '" tabindex="0" role="button" aria-label="Open ' + esc(p.title) + '"><img class="thumb" src="' + esc(p.img) + '" alt="' + esc(p.title) + ' preview" width="800" height="600" loading="lazy">' +
      '<div class="body"><span class="cat">' + esc(catNames[p.cat] || p.cat) + '</span><h3>' + esc(p.title) + '</h3><p>' + esc(p.text) + '</p>' +
      '<div class="stack">' + p.tags.map(function(t){ return '<span>' + esc(t) + '</span>'; }).join("") + '</div>' +
      '<span class="link-arrow">View details</span></div></article>';
  }
  $$("[data-render='projects']").forEach(function(el){
    var onlyFeatured = el.hasAttribute("data-featured");
    var fbar = $("#projFilters"), current = "all";
    function draw(){
      var list = S.projects.filter(function(p){ return (!onlyFeatured || p.featured) && (current === "all" || p.cat === current); });
      el.innerHTML = list.length ? list.map(projCard).join("") : '<div class="empty" style="grid-column:1/-1">No projects in this category yet.</div>';
    }
    if(fbar){
      var cats = ["all"]; S.projects.forEach(function(p){ if(cats.indexOf(p.cat) < 0) cats.push(p.cat); });
      fbar.innerHTML = cats.map(function(c, i){ return '<button class="fbtn" type="button" data-f="' + c + '" aria-pressed="' + (i === 0) + '">' + (c === "all" ? "All" : catNames[c] || c) + '</button>'; }).join("");
      fbar.addEventListener("click", function(e){
        var b = e.target.closest("button"); if(!b) return;
        current = b.getAttribute("data-f");
        $$("button", fbar).forEach(function(x){ x.setAttribute("aria-pressed", x === b); });
        draw();
      });
    }
    draw();
  });

  /* ---------- news ---------- */
  var news = (S.news || []).slice().sort(function(a, b){ return a.date < b.date ? 1 : -1; });
  function fmt(d){ try{ return new Date(d + "T00:00:00").toLocaleDateString("en-GB", { day:"numeric", month:"short", year:"numeric" }); }catch(e){ return d; } }
  function newsCard(n){
    return '<button type="button" class="card news" data-open="' + esc(n.id) + '"><img class="thumb" src="' + esc(n.img) + '" alt="" width="800" height="600" loading="lazy">' +
      '<span class="body"><span class="cat">' + esc(n.cat) + '</span><h3>' + esc(n.title) + '</h3><p>' + esc(n.excerpt) + '</p>' +
      '<span class="meta">' + fmt(n.date) + ' &middot; Read article</span></span></button>';
  }
  function featureCard(n){
    return '<button type="button" class="feature" data-open="' + esc(n.id) + '"><img src="' + esc(n.img) + '" alt="" width="800" height="600">' +
      '<span class="body"><span class="cat">Latest &middot; ' + esc(n.cat) + '</span><h3>' + esc(n.title) + '</h3><p>' + esc(n.excerpt) + '</p>' +
      '<span class="meta">' + fmt(n.date) + ' &middot; Read article</span></span></button>';
  }
  var modal = $("#modal");
  function swapImg(src){
    var im = $("#mImg"); im.src = src; delete im.dataset.photoTried; if(window.__upgrade) window.__upgrade(im);
  }
  function openProject(i){
    var p = S.projects[i]; if(!p || !modal) return;
    $("#mCat").textContent = (catNames[p.cat] || p.cat) + " project";
    $("#mTitle").textContent = p.title;
    var more = (S.projectDetails || {})[p.title];
    $("#mBody").innerHTML = "<p>" + esc(p.text) + "</p>" + (more ? "<p>" + esc(more) + "</p>" : "") +
      '<div class="stack" style="margin-top:6px">' + p.tags.map(function(t){ return '<span>' + esc(t) + '</span>'; }).join("") + '</div>';
    if($("#mExtra")) $("#mExtra").innerHTML = '<div class="cta" style="margin-top:22px"><a class="btn btn-main" href="request.html">Request a similar project</a><a class="btn btn-line" href="contact.html">Ask a question</a></div>';
    swapImg(p.img);
    modal.classList.add("open"); document.body.style.overflow = "hidden"; $("#mClose").focus();
  }
  function openArticle(id){
    var n = news.filter(function(x){ return x.id === id; })[0]; if(!n || !modal) return;
    var words = n.body.join(" ").split(/\s+/).length, mins = Math.max(1, Math.round(words / 180));
    $("#mCat").textContent = n.cat + " · " + fmt(n.date) + " · " + mins + " min read";
    $("#mTitle").textContent = n.title;
    $("#mBody").innerHTML = n.body.map(function(p){ return "<p>" + esc(p) + "</p>"; }).join("");
    var link = location.href.split("#")[0] + "#read-" + n.id;
    if($("#mExtra")) $("#mExtra").innerHTML = '<div class="share"><small>Share this article</small>' +
      '<a class="btn btn-wa btn-sm" href="https://wa.me/?text=' + encodeURIComponent(n.title + " " + link) + '" target="_blank" rel="noopener">WhatsApp</a>' +
      '<button class="btn btn-line btn-sm" type="button" data-copy="' + esc(link) + '">Copy link</button></div>';
    swapImg(n.img);
    modal.classList.add("open"); document.body.style.overflow = "hidden"; $("#mClose").focus();
  }
  function closeArticle(){ if(modal){ modal.classList.remove("open"); document.body.style.overflow = ""; } }
  if(modal){
    modal.addEventListener("click", function(e){ if(e.target === modal || e.target.id === "mClose") closeArticle(); });
    document.addEventListener("keydown", function(e){ if(e.key === "Escape") closeArticle(); });
  }
  document.addEventListener("click", function(e){
    var o = e.target.closest("[data-open]"); if(o) openArticle(o.getAttribute("data-open"));
    var pr = e.target.closest("[data-proj]"); if(pr) openProject(+pr.getAttribute("data-proj"));
  });
  document.addEventListener("keydown", function(e){
    if((e.key === "Enter" || e.key === " ") && e.target.getAttribute && e.target.getAttribute("data-proj") !== null){ e.preventDefault(); openProject(+e.target.getAttribute("data-proj")); }
  });
  /* open an article or project straight from a link such as news.html#read-flask-api */
  function fromHash(){
    var h = location.hash || "";
    if(h.indexOf("#read-") === 0) openArticle(h.slice(6));
    else if(h.indexOf("#project-") === 0) openProject(+h.slice(9));
  }
  setTimeout(fromHash, 60); window.addEventListener("hashchange", fromHash);
  $$("[data-render='news']").forEach(function(el){
    var lim = +el.getAttribute("data-limit") || 999, cat = "all", q = "";
    var feat = $("#newsFeature"), fbar = $("#newsFilters"), sbox = $("#newsSearch");
    function draw(){
      var list = news.filter(function(n){
        return (cat === "all" || n.cat === cat) && (!q || (n.title + " " + n.excerpt + " " + n.cat).toLowerCase().indexOf(q) >= 0);
      });
      var showFeature = feat && list.length && cat === "all" && !q;
      if(feat) feat.innerHTML = showFeature ? featureCard(list[0]) : "";
      var rest = showFeature ? list.slice(1) : list;
      el.innerHTML = rest.slice(0, lim).map(newsCard).join("");
      if(!list.length) el.innerHTML = '<div class="empty" style="grid-column:1/-1">No articles match. Try another word or category.</div>';
    }
    if(fbar){
      var cats = ["all"]; news.forEach(function(n){ if(cats.indexOf(n.cat) < 0) cats.push(n.cat); });
      fbar.innerHTML = cats.map(function(c, i){ return '<button class="fbtn" type="button" data-f="' + esc(c) + '" aria-pressed="' + (i === 0) + '">' + (c === "all" ? "All" : esc(c)) + '</button>'; }).join("");
      fbar.addEventListener("click", function(e){
        var b = e.target.closest("button"); if(!b) return;
        cat = b.getAttribute("data-f");
        $$("button", fbar).forEach(function(x){ x.setAttribute("aria-pressed", x === b); });
        draw();
      });
    }
    if(sbox) sbox.addEventListener("input", function(){ q = sbox.value.trim().toLowerCase(); draw(); });
    draw();
  });

  /* ---------- rotating role words (home) ---------- */
  var rot = $("#rot");
  if(rot && !window.matchMedia("(prefers-reduced-motion: reduce)").matches){
    var words = ["Python developer", "PostgreSQL specialist", "problem solver", "Technician"], i = 0;
    setInterval(function(){
      rot.style.opacity = 0;
      setTimeout(function(){ i = (i + 1) % words.length; rot.textContent = words[i]; rot.style.opacity = 1; }, 300);
    }, 2600);
  }

  /* ---------- contact form -> WhatsApp ---------- */
  var f = $("#waForm");
  if(f){
    var n = $("#fName"), s = $("#fService"), m = $("#fMsg"), w = $("#waSend");
    var build = function(){
      var t = "Hello Cheruiyot, ";
      if(n.value.trim()) t += "my name is " + n.value.trim() + ". ";
      if(s.value) t += "I am interested in: " + s.value + ". ";
      t += m.value.trim() || "I saw your portfolio and would like to talk.";
      w.href = "https://wa.me/" + S.phone + "?text=" + encodeURIComponent(t);
    };
    [n, s, m].forEach(function(x){ x.addEventListener("input", build); x.addEventListener("change", build); });
    f.addEventListener("submit", function(e){ e.preventDefault(); });
    build();
  }
  var cp = $("#copyNum");
  if(cp) cp.addEventListener("click", function(){
    var old = cp.textContent;
    try{ navigator.clipboard.writeText("+" + S.phone).then(function(){ cp.textContent = "Copied"; setTimeout(function(){ cp.textContent = old; }, 1600); }, function(){ cp.textContent = "+" + S.phone; }); }
    catch(e){ cp.textContent = "+" + S.phone; }
  });


  /* ---------- organization request form -> WhatsApp ---------- */
  var rf = $("#reqForm");
  if(rf){
    var g = function(id){ return $("#" + id).value.trim(); };
    var rs = $("#reqSend"), prev = $("#rPrev"), err = $("#reqErr");
    var make = function(){
      var L = ["Hello Cheruiyot, I would like to request a project for my organization.", ""];
      L.push("Organization: " + (g("rOrg") || "-"));
      if(g("rPerson")) L.push("Contact person: " + g("rPerson"));
      if(g("rPhone")) L.push("Phone: " + g("rPhone"));
      if(g("rType")) L.push("Project type: " + g("rType"));
      if(g("rTime")) L.push("Timeline: " + g("rTime"));
      if(g("rBudget")) L.push("Budget: " + g("rBudget"));
      L.push("", "Project details:", g("rDesc") || "-");
      if(g("rOrg") && g("rDesc")) err.textContent = "";
      var t = L.join("\n"); prev.value = t;
      rs.href = "https://wa.me/" + S.phone + "?text=" + encodeURIComponent(t);
    };
    $$("input, select, textarea", rf).forEach(function(x){ x.addEventListener("input", make); x.addEventListener("change", make); });
    rf.addEventListener("submit", function(e){ e.preventDefault(); });
    rs.addEventListener("click", function(e){
      if(!g("rOrg") || !g("rDesc")){ e.preventDefault(); err.textContent = "Please add your organization name and a short description of the project."; (g("rOrg") ? $("#rDesc") : $("#rOrg")).focus(); }
      else err.textContent = "";
    });
    make();
  }

  /* ---------- back button ---------- */
  $$("[data-back]").forEach(function(b){
    b.addEventListener("click", function(){
      try{ if(document.referrer && history.length > 1){ history.back(); return; } }catch(e){}
      window.location.href = "index.html";
    });
  });

  /* ---------- drop-in photos ----------
     Put a real photo in the images folder with the same name as a picture
     (for example images/service-1.jpg for images/service-1.svg) and it is
     used automatically. Tried in order: .jpg, .jpeg, .png, .webp */
  var EXTS = [".jpg", ".jpeg", ".png", ".webp"];
  function upgrade(img){
    var src = img.getAttribute("src") || "";
    if(img.dataset.photoTried || !/images\/[^\/]+\.svg$/.test(src)) return;
    img.dataset.photoTried = "1";
    var base = src.replace(/\.svg$/, ""), i = 0;
    (function next(){
      if(i >= EXTS.length) return;
      var test = new Image(), url = base + EXTS[i++];
      test.onload = function(){ img.src = url; };
      test.onerror = next;
      test.src = url;
    })();
  }
  window.__upgrade = upgrade;
  function scan(root){ $$("img", root).forEach(upgrade); }
  scan(document);
  if(window.MutationObserver){
    new MutationObserver(function(list){
      list.forEach(function(m){ [].forEach.call(m.addedNodes, function(n){ if(n.nodeType === 1){ if(n.tagName === "IMG") upgrade(n); else scan(n); } }); });
    }).observe(document.body, { childList:true, subtree:true });
  }

  var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  /* ---------- toast ---------- */
  var toastEl = document.createElement("div"); toastEl.className = "toast"; toastEl.setAttribute("role", "status"); document.body.appendChild(toastEl);
  var toastT;
  function toast(msg){ toastEl.textContent = msg; toastEl.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(function(){ toastEl.classList.remove("show"); }, 2000); }
  document.addEventListener("click", function(e){
    var c = e.target.closest("[data-copy]"); if(!c) return;
    var txt = c.getAttribute("data-copy");
    try{ navigator.clipboard.writeText(txt).then(function(){ toast("Link copied"); }, function(){ toast("Copy failed. Select the address bar instead."); }); }
    catch(err){ toast("Copy failed. Select the address bar instead."); }
  });

  /* ---------- light / dark mode ---------- */
  var tb = $("#themeBtn");
  if(tb) tb.addEventListener("click", function(){
    var root = document.documentElement, next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try{ localStorage.setItem("theme", next); }catch(e){}
    toast(next === "dark" ? "Dark mode on" : "Light mode on");
  });

  /* ---------- Kenya clock in the footer ---------- */
  var ke = $("#keTime");
  if(ke){
    var tick = function(){ try{ ke.textContent = new Intl.DateTimeFormat("en-GB", { timeZone:"Africa/Nairobi", hour:"2-digit", minute:"2-digit" }).format(new Date()); }catch(e){ ke.textContent = ""; } };
    tick(); setInterval(tick, 20000);
  }

  /* ---------- hero spotlight follows the pointer ---------- */
  var hero = $(".hero");
  if(hero && !calm){
    hero.addEventListener("mousemove", function(e){
      var r = hero.getBoundingClientRect();
      hero.style.setProperty("--mx", (e.clientX - r.left) + "px"); hero.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
  }

  /* ---------- service finder (services page) ---------- */
  var fo = $("#fOpts"), fr = $("#fRes");
  if(fo && fr){
    var cards = $$(".svc");
    var goals = ["Sell tickets or take bookings", "Keep land or property records safe", "Help people find their way around campus", "Connect people with help in a community", "Organise and grow a community group"];
    fo.innerHTML = goals.map(function(g, i){ return '<button class="fbtn" type="button" data-g="' + i + '" aria-pressed="false">' + g + '</button>'; }).join("");
    fo.addEventListener("click", function(e){
      var b = e.target.closest("button"); if(!b) return;
      var i = +b.getAttribute("data-g"), c = cards[i]; if(!c) return;
      $$("button", fo).forEach(function(x){ x.setAttribute("aria-pressed", x === b); });
      fr.innerHTML = "<small>Best match</small><h4>" + esc(c.querySelector("h3").textContent) + "</h4><p>" + esc(c.querySelector("p").textContent) + "</p><ul>" +
        $$("li", c).map(function(li){ return "<li>" + esc(li.textContent) + "</li>"; }).join("") + '</ul><div class="cta"><a class="btn btn-main btn-sm" href="request.html#type-' + i + '">Request this platform</a><a class="btn btn-ghost btn-sm" href="contact.html">Ask a question</a></div>';
      fr.classList.add("show");
    });
  }

  /* ---------- preselect a service from the link (request.html#type-2) ---------- */
  var tm = /^#type-(\d)$/.exec(location.hash || "");
  if(tm){
    var sel1 = $("#rType") || $("#fService");
    if(sel1 && sel1.options[+tm[1] + 1]){ sel1.selectedIndex = +tm[1] + 1; sel1.dispatchEvent(new Event("change")); }
  }

  /* ---------- scroll progress bar ---------- */
  var prog = $("#progress");
  if(prog){
    var upd = function(){ var h = document.documentElement.scrollHeight - window.innerHeight; prog.style.width = (h > 0 ? Math.min(100, window.scrollY / h * 100) : 0) + "%"; };
    window.addEventListener("scroll", upd, { passive:true }); window.addEventListener("resize", upd); upd();
  }

  /* ---------- count-up numbers ---------- */
  $$("[data-count]").forEach(function(el){
    var end = +el.getAttribute("data-count"), suf = el.getAttribute("data-suffix") || "", t0 = null, dur = 1300;
    if(calm) return;
    function step(t){
      if(t0 === null) t0 = t;
      var k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(end * e) + suf;
      if(k < 1) requestAnimationFrame(step); else el.textContent = end + suf;
    }
    if("IntersectionObserver" in window){
      var io = new IntersectionObserver(function(es){ es.forEach(function(x){ if(x.isIntersecting){ io.disconnect(); requestAnimationFrame(step); } }); });
      io.observe(el);
    }
  });

  /* ---------- quick search (Ctrl+K, / or the search button) ---------- */
  var items = [
    ["Home", "index.html", "Page"], ["About me", "about.html", "Page"], ["Services", "services.html", "Page"], ["Skills and languages", "skills.html", "Page"],
    ["PostgreSQL and databases", "skills.html#database", "Page"], ["Projects", "projects.html", "Page"], ["News and articles", "news.html", "Page"],
    ["Contact", "contact.html", "Page"], ["Request a project", "request.html", "Page"], ["My CV", "cv.html", "Page"],
    ["Ticket Booking Platform", "services.html", "Service"], ["Land Registry System", "services.html", "Service"], ["Campus Navigation", "services.html", "Service"],
    ["Village Support", "services.html", "Service"], ["Kipkebe Village Empowerment System", "services.html", "Service"]
  ];
  (S.projects || []).forEach(function(p, i){ items.push([p.title, "projects.html#project-" + i, "Project"]); });
  (S.languages || []).forEach(function(l){ items.push([l[0] + " (" + l[1] + "%)", "skills.html", "Skill"]); });
  (S.news || []).forEach(function(n){ items.push([n.title, "news.html#read-" + n.id, "Article"]); });
  var pal = document.createElement("div"); pal.className = "pal"; pal.id = "pal";
  pal.innerHTML = '<div class="pal-box" role="dialog" aria-modal="true" aria-label="Search the site"><input id="palIn" type="search" placeholder="Search pages, services, projects, articles" autocomplete="off" aria-label="Search"><ul id="palList" role="listbox"></ul><div class="pal-foot"><span>Up and down to choose, Enter to open</span><span>Esc to close</span></div></div>';
  document.body.appendChild(pal);
  var pin = $("#palIn"), plist = $("#palList"), sel = 0, shown = [];
  function renderPal(){
    var q = pin.value.trim().toLowerCase();
    shown = items.filter(function(it){ return !q || (it[0] + " " + it[2]).toLowerCase().indexOf(q) >= 0; }).slice(0, 9);
    if(sel >= shown.length) sel = 0;
    plist.innerHTML = shown.length ? shown.map(function(it, i){
      return '<li><a href="' + it[1] + '" role="option" aria-selected="' + (i === sel) + '"><span>' + esc(it[0]) + '</span><small>' + it[2] + '</small></a></li>';
    }).join("") : '<li class="pal-empty">Nothing found. Try another word.</li>';
  }
  function openPal(){ pal.classList.add("open"); pin.value = ""; sel = 0; renderPal(); setTimeout(function(){ pin.focus(); }, 20); }
  function closePal(){ pal.classList.remove("open"); }
  pin.addEventListener("input", function(){ sel = 0; renderPal(); });
  pin.addEventListener("keydown", function(e){
    if(e.key === "ArrowDown"){ e.preventDefault(); sel = Math.min(shown.length - 1, sel + 1); renderPal(); }
    else if(e.key === "ArrowUp"){ e.preventDefault(); sel = Math.max(0, sel - 1); renderPal(); }
    else if(e.key === "Enter" && shown[sel]){ window.location.href = shown[sel][1]; }
  });
  pal.addEventListener("click", function(e){ if(e.target === pal) closePal(); });
  plist.addEventListener("click", function(){ closePal(); });
  var sb = $("#searchBtn"); if(sb) sb.addEventListener("click", openPal);
  document.addEventListener("keydown", function(e){
    var typing = /^(INPUT|TEXTAREA|SELECT)$/.test((e.target.tagName || ""));
    if((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k"){ e.preventDefault(); openPal(); }
    else if(e.key === "/" && !typing){ e.preventDefault(); openPal(); }
    else if(e.key === "Escape") closePal();
  });

  /* ---------- print button (CV page) ---------- */
  var pr = $("#printCv");
  if(pr) pr.addEventListener("click", function(){ try{ window.print(); }catch(e){} });

  /* ---------- footer year, back to top ---------- */
  var yr = $("#yr"); if(yr) yr.textContent = new Date().getFullYear();
  var tt = $("#toTop");
  if(tt){
    window.addEventListener("scroll", function(){ tt.classList.toggle("show", window.scrollY > 600); }, { passive:true });
    tt.addEventListener("click", function(){ window.scrollTo({ top:0 }); });
  }
})();
