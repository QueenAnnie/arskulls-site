/* Shared header, contact section and footer for every page, so they're edited in one place. */
(function () {
  var C = {
    email: "ane@arskulls.com",
    phone: "+27 74 524 4250",
    whatsapp: "https://wa.me/27745244250",
    area: "Randpark Ridge, Johannesburg",
    form: "https://docs.google.com/forms/d/e/1FAIpQLSfQ9z0qShfvWob7qsg_RwXpuuv-7hec4V25VyEInNgTpGNNXQ/viewform?usp=sf_link",
    quote: "https://quote.arskulls.com",
    socials: [
      ["Instagram", "https://www.instagram.com/ar_skulls/"],
      ["Facebook", "https://www.facebook.com/ARskulls"],
      ["TikTok", "https://www.tiktok.com/@ar.skulls"],
      ["WhatsApp", "https://wa.me/27745244250"]
    ]
  };
  window.SITE = C;

  var pages = [["index.html", "Home"], ["services.html", "Services"], ["about.html", "About Me"], ["blog.html", "Blog"], ["#contact", "Contact Me"]];
  var here = location.pathname.split("/").pop() || "index.html";
  var depth = document.body.getAttribute("data-depth") === "1" ? "../" : "";

  var header = document.createElement("header");
  header.className = "top";
  header.innerHTML =
    '<div class="wrap"><a class="brand" href="' + depth + 'index.html">AR Skulls</a>' +
    '<button class="menu" type="button" aria-expanded="false" aria-controls="nav">Menu</button>' +
    '<nav id="nav"><ul>' + pages.map(function (p) {
      var href = p[0].charAt(0) === "#" ? p[0] : depth + p[0];
      return '<li><a href="' + href + '"' + (p[0] === here ? ' class="on"' : "") + ">" + p[1] + "</a></li>";
    }).join("") + '<li><a href="' + C.quote + '">Get a quote</a></li></ul></nav></div>';
  document.body.insertBefore(header, document.body.firstChild);

  var btn = header.querySelector(".menu"), nav = header.querySelector("nav");
  btn.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", open ? "true" : "false");
  });
  nav.addEventListener("click", function (e) { if (e.target.tagName === "A") nav.classList.remove("open"); });

  var contact = document.createElement("section");
  contact.id = "contact";
  contact.className = "contact";
  contact.innerHTML =
    '<div class="wrap"><h2>I love a good challenge.</h2>' +
    '<p class="lead" style="margin:0 auto">Send me your trophy and let\'s see where it takes us.</p>' +
    '<div class="btns" style="justify-content:center"><a class="btn solid" href="' + C.quote + '">Get a quote</a>' +
    '<a class="btn line" href="' + C.whatsapp + '">WhatsApp me</a></div>' +
    '<div class="grid3">' +
    '<div><div class="label">Email</div><a href="mailto:' + C.email + '">' + C.email + "</a></div>" +
    '<div><div class="label">Phone</div><a href="tel:+27745244250">' + C.phone + "</a></div>" +
    '<div><div class="label">Studio</div>' + C.area + "</div></div>" +
    '<div class="socials">' + C.socials.map(function (s) { return '<a href="' + s[1] + '" rel="noopener">' + s[0] + "</a>"; }).join("") + "</div></div>";
  var foot = document.createElement("footer");
  foot.innerHTML = '<div class="wrap">&copy; ' + new Date().getFullYear() + " Ané Remmers &middot; AR Skulls</div>";
  document.body.appendChild(contact);
  document.body.appendChild(foot);

  // Pictures: any <div class="pic" data-src="img/x.jpg"> shows the photo, or a placeholder until it's added.
  var SKULL = '<svg viewBox="0 0 200 200" fill="none" stroke="#cfccb6" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">' +
    '<path d="M100 28c-34 0-58 24-58 56 0 20 9 34 22 43v21h72v-21c13-9 22-23 22-43 0-32-24-56-58-56z"/>' +
    '<circle cx="76" cy="92" r="13"/><circle cx="124" cy="92" r="13"/><path d="M100 110l-8 18h16z"/><path d="M82 148v16M100 148v16M118 148v16"/></svg>';
  window.fillPics = function (root) {
    (root || document).querySelectorAll(".pic[data-src]").forEach(function (box) {
      if (box.dataset.done) return;
      box.dataset.done = "1";
      var img = new Image();
      img.alt = box.getAttribute("data-alt") || "";
      img.loading = "lazy";
      img.onerror = function () { box.innerHTML = '<div class="ph"><div>' + SKULL + "Photo coming soon</div></div>"; };
      img.src = depth + encodeURI(box.getAttribute("data-src"));
      box.appendChild(img);
    });
  };
  window.fillPics();
  // Photos written straight into the page (the big first-screen ones) get the same placeholder if missing.
  document.querySelectorAll(".pic > img").forEach(function (img) {
    var box = img.parentNode;
    if (box.hasAttribute("data-src")) return;
    var miss = function () { box.innerHTML = '<div class="ph"><div>' + SKULL + "Photo coming soon</div></div>"; };
    if (img.complete && img.naturalWidth === 0) miss(); else img.addEventListener("error", miss);
  });
})();
