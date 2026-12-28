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

const chromeCopy = {
  ro: {
    invitations: "Invitații", decor: "Decor de eveniment", online: "Invitații online",
    about: "Despre noi", freebies: "Freebies", terms: "Termeni și confidențialitate",
    instagram: "Urmăriți-ne pe Instagram", top: "Înapoi sus ↑",
    navigation: "Navigare principală", footerNavigation: "Linkuri de subsol", languages: "Limba"
  },
  hu: {
    invitations: "Meghívók", decor: "Esküvői dekor", online: "Online meghívó",
    about: "Rólunk", freebies: "Freebies", terms: "Feltételek és adatvédelem",
    instagram: "Kövessetek Instagramon", top: "Vissza a tetejére ↑",
    navigation: "Fő navigáció", footerNavigation: "Lábléc hivatkozásai", languages: "Nyelv"
  },
  en: {
    invitations: "Invitations", decor: "Wedding décor", online: "Online invitations",
    about: "About us", freebies: "Freebies", terms: "Terms & privacy",
    instagram: "Follow us on Instagram", top: "Back to top ↑",
    navigation: "Main navigation", footerNavigation: "Footer links", languages: "Language"
  }
};

function renderSiteChrome(language) {
  const text = chromeCopy[language];
  const currentPage = location.pathname.split("/").pop();
  const nav = [
    ["invitations.html", text.invitations],
    ["decor.html", text.decor],
    ["online.html", text.online],
    ["about.html", text.about],
    ["freebies.html", text.freebies]
  ];
  document.getElementById("site-header").innerHTML = `
    <a class="brand" href="index.html" data-page-link="index.html"><img class="brand-logo" src="logo.png" alt="Friday Stories Studio"></a>
    <nav class="navigation" aria-label="${text.navigation}">
      ${nav.map(([url, label]) => `<a href="${url}" data-page-link="${url}"${currentPage === url ? ' aria-current="page"' : ""}>${label}</a>`).join("")}
    </nav>
    <div class="languages" role="group" aria-label="${text.languages}">
      ${["ro", "hu", "en"].map(lang => `<button type="button" data-lang="${lang}" aria-pressed="${lang === language}">${lang.toUpperCase()}</button>`).join("")}
    </div>`;
  document.getElementById("site-footer").innerHTML = `
    <a class="footer-logo" href="https://www.instagram.com/fridaystoriesstudio/" target="_blank" rel="noopener noreferrer"><img src="logo.png" alt="Friday Stories Studio"></a>
    <a class="footer-instagram" href="https://www.instagram.com/fridaystoriesstudio/" target="_blank" rel="noopener noreferrer">${text.instagram} <span aria-hidden="true">↗</span></a>
    <p class="footer-contact">© 2025 PÉNTEK ALIZ-ERZSÉBET - PFA <span aria-hidden="true">·</span> <a href="mailto:fridaystoriesstudio@gmail.com">fridaystoriesstudio@gmail.com</a> <span aria-hidden="true">·</span> <a href="https://www.instagram.com/fridaystoriesstudio/" target="_blank" rel="noopener noreferrer">@fridaystoriesstudio</a></p>
    <nav class="footer-links" aria-label="${text.footerNavigation}">
      <a href="about.html" data-page-link="about.html">${text.about}</a>
      <a href="freebies.html" data-page-link="freebies.html">${text.freebies}</a>
      <a href="terms.html" data-page-link="terms.html">${text.terms}</a>
      <a href="#">${text.top}</a>
    </nav>`;
}
