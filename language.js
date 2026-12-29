function initialLanguage() {
  const language = new URLSearchParams(location.search).get("lang");
  return ["ro", "hu", "en"].includes(language) ? language : "ro";
}

function updatePageLinks(language) {
  const current = new URL(location.href);
  current.searchParams.set("lang", language);
  history.replaceState(history.state, "", current.href);
  document.querySelectorAll("[data-page-link]").forEach(link => {
    const url = new URL(link.dataset.pageLink, document.baseURI);
    url.searchParams.set("lang", language);
    link.href = url.href;
  });
}

const revealedElements = new WeakSet();
let revealObserver;

function initScrollReveal() {
  if (revealObserver) revealObserver.disconnect();
  if (!("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.querySelectorAll(".reveal-pending").forEach(element => element.classList.remove("reveal-pending"));
    return;
  }

  revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const element = entry.target;
      revealObserver.unobserve(element);
      revealedElements.add(element);
      element.classList.remove("reveal-pending");
    });
  }, {rootMargin: "0px 0px 80px 0px"});

  document.querySelectorAll(".hero-copy, .hero-art, .home-story, .section-heading, .offer-card, .seasonal-intro, .seasonal-card, .qr-hero-copy, .qr-hero-image, .qr-step, .wedding-edit-hero, .wedding-edit-includes, .product, .decor-card, .custom-inquiry, .freebies-hero, .freebie-card, .info-hero, .info-section, .info-back").forEach(element => {
    if (revealedElements.has(element)) return;
    if (element.getBoundingClientRect().top < window.innerHeight || element.contains(document.activeElement)) {
      element.classList.remove("reveal-pending");
      revealedElements.add(element);
      return;
    }
    element.classList.add("scroll-reveal", "reveal-pending");
    revealObserver.observe(element);
  });
}

const chromeCopy = {
  ro: {
    invitations: "Invitații", decor: "Decor de eveniment", online: "Invitații online",
    about: "Despre mine", freebies: "Freebies", bridesmaids: "Cadouri pentru domnișoarele de onoare", seasonal: "Cadouri sezoniere", forever: "Rama pentru totdeauna", qrUpload: "Fotografii prin QR", terms: "Termeni și confidențialitate",
    instagram: "Urmăriți-mă pe Instagram", top: "Înapoi sus",
    navigation: "Navigare principală", footerNavigation: "Linkuri de subsol", languages: "Limba", menu: "Meniu"
  },
  hu: {
    invitations: "Meghívók", decor: "Esküvői dekor", online: "Online meghívó",
    about: "Rólam", freebies: "Freebies", bridesmaids: "Koszorúslány-ajándékok", seasonal: "Szezonális ajándékok", forever: "Örök keret", qrUpload: "QR-kódos képfeltöltés", terms: "Feltételek és adatvédelem",
    instagram: "Kövessetek Instagramon", top: "Vissza a tetejére",
    navigation: "Fő navigáció", footerNavigation: "Lábléc hivatkozásai", languages: "Nyelv", menu: "Menü"
  },
  en: {
    invitations: "Invitations", decor: "Wedding décor", online: "Online invitations",
    about: "About me", freebies: "Freebies", bridesmaids: "Bridesmaid gifts", seasonal: "Seasonal gifts", forever: "Forever frame", qrUpload: "QR photo sharing", terms: "Terms & privacy",
    instagram: "Follow me on Instagram", top: "Back to top",
    navigation: "Main navigation", footerNavigation: "Footer links", languages: "Language", menu: "Menu"
  }
};

function renderSiteChrome(language) {
  const text = chromeCopy[language];
  const currentPage = location.pathname.split("/").pop();
  const nav = [
    ["invitations.html", text.invitations],
    ["forever.html", text.forever],
    ["decor.html", text.decor],
    ["online.html", text.online],
    ["wedding-edit.html", "The Wedding Edit"],
    ["qr-upload.html", text.qrUpload],
    ["bridesmaids.html", text.bridesmaids],
    ["seasonal.html", text.seasonal],
    ["freebies.html", text.freebies],
    ["about.html", text.about]
  ];
  document.getElementById("site-header").innerHTML = `
    <a class="brand" href="index.html" data-page-link="index.html"><img class="brand-logo" src="logo.png" alt="Friday Stories Studio"></a>
    <nav class="navigation" id="site-navigation" aria-label="${text.navigation}">
      ${nav.map(([url, label]) => `<a href="${url}" data-page-link="${url}"${currentPage === url ? ' aria-current="page"' : ""}>${label}</a>`).join("")}
    </nav>
    <div class="header-actions"><div class="languages" role="group" aria-label="${text.languages}">
      ${["ro", "hu", "en"].map(lang => `<button type="button" data-lang="${lang}" aria-pressed="${lang === language}">${lang.toUpperCase()}</button>`).join("")}
    </div><button class="menu-toggle" type="button" aria-label="${text.menu}" aria-controls="site-navigation" aria-expanded="false"><span></span><span></span><span></span></button></div>`;
  document.getElementById("site-footer").innerHTML = `
    <a class="footer-logo" href="https://www.instagram.com/fridaystoriesstudio/" target="_blank" rel="noopener noreferrer"><img src="logo.png" alt="Friday Stories Studio"></a>
    <a class="footer-instagram" href="https://www.instagram.com/fridaystoriesstudio/" target="_blank" rel="noopener noreferrer">${text.instagram}</a>
    <p class="footer-contact">© 2025 PÉNTEK ALIZ-ERZSÉBET - PFA <span aria-hidden="true">·</span> <a href="mailto:fridaystoriesstudio@gmail.com">fridaystoriesstudio@gmail.com</a> <span aria-hidden="true">·</span> <a href="https://www.instagram.com/fridaystoriesstudio/" target="_blank" rel="noopener noreferrer">@fridaystoriesstudio</a></p>
    <nav class="footer-links" aria-label="${text.footerNavigation}">
      <a href="about.html" data-page-link="about.html">${text.about}</a>
      <a href="freebies.html" data-page-link="freebies.html">${text.freebies}</a>
      <a href="terms.html" data-page-link="terms.html">${text.terms}</a>
      <a href="#">${text.top}</a>
    </nav>`;
}

function closeSiteMenu(restoreFocus = false) {
  const toggle = document.querySelector(".menu-toggle");
  if (!toggle || toggle.getAttribute("aria-expanded") !== "true") return;
  toggle.setAttribute("aria-expanded", "false");
  document.getElementById("site-navigation").classList.remove("is-open");
  if (restoreFocus) toggle.focus();
}

document.addEventListener("click", event => {
  const toggle = event.target.closest(".menu-toggle");
  if (toggle) {
    const open = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", String(open));
    document.getElementById("site-navigation").classList.toggle("is-open", open);
  } else if (!event.target.closest("#site-header")) {
    closeSiteMenu();
  }
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeSiteMenu(true);
});
window.addEventListener("resize", () => {
  if (window.innerWidth > 1100) closeSiteMenu();
});
