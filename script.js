const fallbackData = {
  en: {
    ticker: "RCB wins the IPL after 17 years — Heavy rainfall alert in Bengaluru — Metro Yellow Line inaugurated",
    stories: [
      { category: "city", title: "Bengaluru Metro Yellow Line opens more of the city", summary: "New connectivity is reducing travel time and easing congestion across major residential and business corridors.", image: "yellowline.png", date: "Today" },
      { category: "sports", title: "RCB begins a new chapter after the historic IPL win", summary: "The victory parade brought thousands of fans together in a celebration across central Bengaluru.", image: "rcb.png", date: "Yesterday" },
      { category: "weather", title: "Heavy rain forecast across Bengaluru", summary: "Residents are advised to plan for slower traffic and brief waterlogging in low-lying areas.", image: "heavy rain.jpeg", date: "Today" },
      { category: "city", title: "BMTC adds more electric buses to its fleet", summary: "The additional buses aim to improve frequency and make city travel cleaner and more reliable.", image: "electric bus.avif", date: "2 days ago" },
      { category: "city", title: "Bengaluru prepares for the next tech summit", summary: "Organisers are highlighting start-ups, research partnerships and local innovation at the city event.", image: "techsumit.jpg", date: "3 days ago" },
      { category: "sports", title: "Chinnaswamy Stadium gears up for the season", summary: "Venue teams are preparing for packed concerts and major sporting fixtures in the capital.", image: "chinnaswami cricket stadium.jpeg", date: "4 days ago" }
    ],
    events: [
      { date: "15", month: "AUG", title: "Independence Day Flower Show", place: "Lalbagh Botanical Garden" },
      { date: "22", month: "AUG", title: "Justin Bieber Live Concert", place: "M. Chinnaswamy Stadium" },
      { date: "30", month: "AUG", title: "Bengaluru Tech Summit Preview", place: "Palace Grounds" }
    ]
  },
  kn: {
    ticker: "ಆರ್‌ಸಿಬಿ 17 ವರ್ಷಗಳ ನಂತರ ಐಪಿಎಲ್ ಜಯ — ಬೆಂಗಳೂರಿನಲ್ಲಿ ಭಾರೀ ಮಳೆಯ ಎಚ್ಚರಿಕೆ — ಮೆಟ್ರೋ ಯೆಲ್ಲೋ ಲೈನ್ ಉದ್ಘಾಟನೆ",
    stories: [
      { category: "city", title: "ಬೆಂಗಳೂರು ಮೆಟ್ರೋ ಯೆಲ್ಲೋ ಲೈನ್ ನಗರಕ್ಕೆ ಹೊಸ ಸಂಪರ್ಕ", summary: "ಹೊಸ ಮೆಟ್ರೋ ವಿಸ್ತರಣೆಯಿಂದ ಪ್ರಯಾಣ ಸಮಯ ಕಡಿಮೆ ಆಗಿ ಪ್ರಮುಖ ರಸ್ತೆಗಳ ಸಂಚಾರ ದಟ್ಟಣೆಯಲ್ಲಿ ಭಾರೀ ಸುಧಾರಣೆ ಸಿಗಲಿದೆ.", image: "yellowline.png", date: "ಇಂದು" },
      { category: "sports", title: "ಐತಿಹಾಸಿಕ ಐಪಿಎಲ್ ಜಯದ ನಂತರ ಆರ್‌ಸಿಬಿ ಸಂಭ್ರಮ", summary: "17 ವರ್ಷಗಳ प्रतीಕ್ಷೆಯ ನಂತರ ವಿಜೇತ ಟ್ರೋಫಿ ತಂದ ಪ್ರಖ್ಯಾತ ವಿಜಯ ಮೆರವಣಿಗೆಯ ಕாட்சಿ.", image: "rcb.png", date: "ನಿನ್ನೆ" },
      { category: "weather", title: "ಬೆಂಗಳೂರಿನಲ್ಲಿ ಮುಂದಿನ ಘಟ್ಟದಲ್ಲಿ ಭಾರೀ ಮಳೆ", summary: "ಸಂಚಾರ ನಿಧಾನವಾಗಬಹುದು ಮತ್ತು ಕಡಿಮೆ ಪ್ರದೇಶಗಳಲ್ಲಿ ವರುಣಕಾಲದ ನೀರಿನ ಸಮಸ್ಯೆ ಎದುರಾಗಬಹುದು.", image: "heavy rain.jpeg", date: "ಇಂದು" },
      { category: "city", title: "ಬಿಎಂಟಿಸಿ ಹೆಚ್ಚು ಹೊಸ ವಿದ್ಯುತ್ ಬಸ್‌ಗಳನ್ನು ಸೇರಿಸಲಿದೆ", summary: "ಕಡೆಗಾಲದ ಸೇವಾ ಸಮಯ ಮತ್ತು ನಗರದ ವಾಯುಶುದ್ಧತೆಗೆ ಹೊಸ ಬಸ್‌ಗಳು ನೆರವಾಗುತ್ತವೆ.", image: "electric bus.avif", date: "2 ದಿನಗಳ ಹಿಂದೆ" },
      { category: "city", title: "ಮುಂದಿನ ಬೆಂಗಳೂರು ಟೆಕ್ ಸಮಿಟ್‌ಗೆ ಸಿದ್ಧತೆ", summary: "ಸ್ಟಾರ್ಟ್-ಅಪ್‌ಗಳು, ಸಂಶೋಧನಾ ಸಹಭಾಗಿತ್ವ ಮತ್ತು ಸ್ಥಳೀಯ ನಾವೀನ್ಯತೆ ಈ ಕಾರ್ಯಕ್ರಮದ ಮುಖ್ಯಾಂಶವಾಗಿವೆ.", image: "techsumit.jpg", date: "3 ದಿನಗಳ ಹಿಂದೆ" },
      { category: "sports", title: "ಚಿನ್ನಸ್ವಾಮಿ ಕ್ರೀಡಾಂಗಣವು ಹೊಸ ಕ್ರೀಡಾ ಋತುವಿಗೆ ಸಜ್ಜು", summary: "ಪ್ರಮುಖ ಕ್ರೀಡಾ ಪಂದ್ಯಗಳು ಮತ್ತು ಸಂಗೀತ ಕಾರ್ಯಕ್ರಮಗಳಿಗೆ ಸ್ಥಳವನ್ನು ಸಿದ್ಧಪಡಿಸಲಾಗಿದೆ.", image: "chinnaswami cricket stadium.jpeg", date: "4 ದಿನಗಳ ಹಿಂದೆ" }
    ],
    events: [
      { date: "15", month: "ಆಗಸ್ಟ್", title: "ಸ್ವಾತಂತ್ರ್ಯ ದಿನ ಹೂವಿನ ಪ್ರದರ್ಶನ", place: "ಲಾಲ್‌ಬಾಗ್ ಬೋಟಾನಿಕಲ್ ಗಾರ್ಡನ್" },
      { date: "22", month: "ಆಗಸ್ಟ್", title: "ಜಸ್ಟಿನ್ ಬಿಬರ್ ಲೈವ್ ಕಚೇರಿ", place: "ಎಂ. ಚಿನ್ನಸ್ವಾಮಿ ಕ್ರೀಡಾಂಗಣ" },
      { date: "30", month: "ಆಗಸ್ಟ್", title: "ಬೆಂಗಳೂರು ಟೆಕ್ ಸಮಿಟ್ ಪ್ರಿವ್ಯೂ", place: "ಪ್ಯಾಲೆಸ್ ಗ್ರೌಂಡ್ಸ್" }
    ]
  }
};

const translations = {
  en: {
    brand: "Namma News", tagline: "Bengaluru's local voice", menu: "Menu",
    topStories: "Top Stories", sports: "Sports", weather: "Weather", events: "Events", contact: "Contact",
    breaking: "Breaking", localEdition: "Bengaluru Edition", heroTitle: "The news that matters to our city",
    heroDescription: "Clear, fast and local reporting for Bengaluru and Karnataka.",
    searchLabel: "Search news", searchPlaceholder: "Search news...", latest: "Latest updates",
    all: "All", city: "City", weatherNow: "Weather now", rainAlert: "Heavy rainfall alert", windInfo: "Winds 18 km/h",
    aroundCity: "Around the city", upcomingEvents: "Upcoming Events",
    rcbHeading: "RCB celebrates a historic IPL victory",
    rcbSummary: "Thousands of fans filled Bengaluru's streets after RCB lifted the IPL trophy following a 17-year wait.",
    readLatest: "Read latest sports news →", watch: "Watch", videoTitle: "News Bulletin",
    videoUnsupported: "Your browser does not support the video tag.", contactUs: "Contact us",
    storyTip: "Have a local story tip?", storyTipText: "Send us a message and help us cover the stories that matter.",
    name: "Name", email: "Email", message: "Message", send: "Send message",
    footerCopy: "© 2026 Namma News. All rights reserved.", noResults: "No news found.",
    formSuccess: "Thank you. Your message has been received.", formError: "Please complete all fields with a valid email."
  },
  kn: {
    brand: "ನಮ್ಮ ನ್ಯೂಸ್", tagline: "ಬೆಂಗಳೂರು ಸ್ಥಳೀಯ ಧ್ವನಿ", menu: "ಮೆನು",
    topStories: "ಮುಖ್ಯ ಸುದ್ದಿಗಳು", sports: "ಕ್ರೀಡೆ", weather: "ಹವಾಮಾನ", events: "ಕಾರ್ಯಕ್ರಮಗಳು", contact: "ಸಂಪರ್ಕ",
    breaking: "ತಾಜಾ ಸುದ್ದಿ", localEdition: "ಬೆಂಗಳೂರು ಸಂಚಿಕೆ", heroTitle: "ನಮ್ಮ ನಗರದ ಪ್ರಮುಖ ಸುದ್ದಿಗಳು",
    heroDescription: "ಬೆಂಗಳೂರು ಮತ್ತು ಕರ್ನಾಟಕಕ್ಕಾಗಿ ಸ್ಪಷ್ಟ, ವೇಗದ ಮತ್ತು ಸ್ಥಳೀಯ ವರದಿ.",
    searchLabel: "ಸುದ್ದಿ ಹುಡುಕಿ", searchPlaceholder: "ಸುದ್ದಿ ಹುಡುಕಿ...", latest: "ತಾಜಾ ಮಾಹಿತಿ",
    all: "ಎಲ್ಲಾ", city: "ನಗರ", weatherNow: "ಈಗಿನ ಹವಾಮಾನ", rainAlert: "ಭಾರೀ ಮಳೆಯ ಎಚ್ಚರಿಕೆ", windInfo: "ಗಾಳಿ 18 km/h",
    aroundCity: "ನಗರದ ಸುತ್ತ", upcomingEvents: "ಮುಂದಿನ ಕಾರ್ಯಕ್ರಮಗಳು",
    rcbHeading: "ಆರ್‌ಸಿಬಿ ಐತಿಹಾಸಿಕ ಐಪಿಎಲ್ ವಿಜಯವನ್ನು ಸಂಭ್ರಮಿಸಿದೆ",
    rcbSummary: "17 ವರ್ಷಗಳ प्रतीಕ್ಷೆಯ ನಂತರ ಆರ್‌ಸಿಬಿ ಟ್ರೋಫಿ ಎತ್ತಿದ ಸಂಭ್ರಮದಲ್ಲಿ ಸಾವಿರಾರು ಅಭಿಮಾನಿಗಳು ಬೆಂಗಳೂರಿನ ಬೀದಿಗಳನ್ನು ತುಂಬಿದರು.",
    readLatest: "ಇತ್ತೀಚಿನ ಕ್ರೀಡಾ ಸುದ್ದಿಗಳನ್ನು ಓದಿ →", watch: "ವೀಕ್ಷಿಸಿ", videoTitle: "ಸುದ್ದಿ ಬulleಟಿನ್",
    videoUnsupported: "ನಿಮ್ಮ ಬ್ರೌಸರ್ ವೀಡಿಯೊ ಟ್ಯಾಗ್ ಅನ್ನು ಬೆಂಬಲಿಸುವುದಿಲ್ಲ.", contactUs: "ಸಂಪರ್ಕಿಸಿ",
    storyTip: "ಸ್ಥಳೀಯ ಸುದ್ದಿಯ ಮಾಹಿತಿ ಇದೆಯೇ?", storyTipText: "ನಮಗೆ ಸಂದೇಶ ಕಳುಹಿಸಿ, ಪ್ರಮುಖ ಸ್ಥಳೀಯ ಸುದ್ದಿಗಳನ್ನು ನಾವು ವರದಿ ಮಾಡಲು ಸಹಾಯ ಮಾಡಿ.",
    name: "ಹೆಸರು", email: "ಇಮೇಲ್", message: "ಸಂದೇಶ", send: "ಸಂದೇಶ ಕಳುಹಿಸಿ",
    footerCopy: "© 2026 ನಮ್ಮ ನ್ಯೂಸ್. ಎಲ್ಲಾ ಹಕ್ಕುಗಳು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.", noResults: "ಯಾವುದೇ ಸುದ್ದಿ ದೊರಕಲಿಲ್ಲ.",
    formSuccess: "ಧನ್ಯವಾದಗಳು. ನಿಮ್ಮ ಸಂದೇಶವನ್ನು ಸ್ವೀಕರಿಸಲಾಗಿದೆ.", formError: "ದಯವಿಟ್ಟು ಎಲ್ಲಾ ಅಂಶಗಳನ್ನು ಸರಿಯಾದ ಇಮೇಲ್‌ನೊಂದಿಗೆ ಪೂರ್ಣಗೊಳಿಸಿ."
  }
};

let currentLanguage = localStorage.getItem("namma-news-lang") || (new URLSearchParams(location.search).get("lang") === "kn" ? "kn" : "en");
let activeFilter = "all";
let searchText = "";

function applyLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  localStorage.setItem("namma-news-lang", language);
  const strings = translations[language];

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    if (strings[key]) element.textContent = strings[key];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
    const key = element.dataset.i18nPlaceholder;
    if (strings[key]) element.placeholder = strings[key];
  });

  document.getElementById("lang-toggle").textContent = language === "en" ? "ಕನ್ನಡ" : "English";
  document.title = language === "kn" ? "ನಮ್ಮ ನ್ಯೂಸ್ - ಬೆಂಗಳೂರು ಸ್ಥಳೀಯ ಸುದ್ದಿ" : "Namma News - Bengaluru Local News";
  const tickerText = fallbackData[language].ticker;
  document.getElementById("ticker-text").textContent =
    `${tickerText}     •     ${tickerText}     •     `;
  renderStories();
  renderEvents();
}

function renderStories() {
  const grid = document.getElementById("news-grid");
  const stories = fallbackData[currentLanguage].stories;
  const query = searchText.toLowerCase();
  const filtered = stories.filter(story =>
    (activeFilter === "all" || story.category === activeFilter) &&
    (!query || `${story.title} ${story.summary}`.toLowerCase().includes(query))
  );

  if (!filtered.length) {
    grid.innerHTML = `<p class="empty-state">${translations[currentLanguage].noResults}</p>`;
    return;
  }

  grid.innerHTML = filtered.map(story => `
    <article class="news-card">
      <img src="${story.image}" alt="${story.title}" loading="lazy">
      <div class="news-card-body">
        <div class="news-meta">
          <span class="category-label">${translations[currentLanguage][story.category] || story.category}</span>
          <time>${story.date}</time>
        </div>
        <h3>${story.title}</h3>
        <p>${story.summary}</p>
      </div>
    </article>
  `).join("");
}

function renderEvents() {
  const list = document.getElementById("events-list");
  list.innerHTML = fallbackData[currentLanguage].events.map(event => `
    <div class="event-row">
      <div class="event-date">${event.date}<br><small>${event.month}</small></div>
      <div><strong>${event.title}</strong><span>${event.place}</span></div>
    </div>
  `).join("");
}

const savedTheme = localStorage.getItem("namma-news-theme");
if (savedTheme === "dark" || (!savedTheme && matchMedia("(prefers-color-scheme: dark)").matches)) {
  document.documentElement.dataset.theme = "dark";
}

document.getElementById("theme-toggle").addEventListener("click", event => {
  const isDark = document.documentElement.dataset.theme === "dark";
  document.documentElement.dataset.theme = isDark ? "light" : "dark";
  localStorage.setItem("namma-news-theme", isDark ? "light" : "dark");
  event.currentTarget.setAttribute("aria-label", isDark ? "Switch to dark mode" : "Switch to light mode");
});

document.getElementById("lang-toggle").addEventListener("click", () => {
  applyLanguage(currentLanguage === "en" ? "kn" : "en");
});

document.querySelector(".menu-button").addEventListener("click", event => {
  const open = document.getElementById("nav-links").classList.toggle("open");
  event.currentTarget.setAttribute("aria-expanded", String(open));
});

document.querySelectorAll(".nav-links a").forEach(link => link.addEventListener("click", () => {
  document.getElementById("nav-links").classList.remove("open");
  document.querySelector(".menu-button").setAttribute("aria-expanded", "false");
}));

document.querySelectorAll(".filter-button").forEach(button => button.addEventListener("click", () => {
  document.querySelectorAll(".filter-button").forEach(item => item.classList.remove("active"));
  button.classList.add("active");
  activeFilter = button.dataset.filter;
  renderStories();
}));

document.getElementById("news-search").addEventListener("input", event => {
  searchText = event.target.value.trim();
  renderStories();
});

document.getElementById("contact-form").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  const status = document.getElementById("form-status");
  if (!form.checkValidity()) {
    status.textContent = translations[currentLanguage].formError;
    form.reportValidity();
    return;
  }
  status.textContent = translations[currentLanguage].formSuccess;
  form.reset();
});

applyLanguage(currentLanguage);
