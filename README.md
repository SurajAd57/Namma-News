# Namma News

A static, bilingual (English and Kannada) local news portal for Bengaluru and Karnataka.

## Features

- **Bilingual Support (English & Kannada):** Switch languages from the header toggle (`ಕನ್ನಡ` / `English`), persisted in `localStorage` and selectable via `?lang=en` or `?lang=kn`.
- **Light & Dark Theme:** Toggle between light and dark modes from the header.
- **Breaking News Ticker:** Scrolling headline ticker in the active language.
- **Search & Category Filters:** Filter top stories by `All`, `City`, `Sports`, or `Weather`, or search stories live by keyword.
- **Weather & Events:** Current Bengaluru weather card and an upcoming city events list.
- **Featured Sports & Video Bulletin:** Highlighted sports story and an embedded HTML5 video bulletin.
- **Story Tip Contact Form:** Client-side validated form for submitting local story tips.
- **Web App Manifest:** Includes `manifest.webmanifest`, `robots.txt`, and `sitemap.xml`.

## Project Structure

```text
.
├── index.html                                    # Main bilingual news portal
├── NammaNews.html                                # Redirects to index.html?lang=en
├── kannadanews.html                              # Redirects to index.html?lang=kn
├── styles.css                                    # Layout, responsive styles, and themes
├── script.js                                     # Translations, stories, events, search, filters, and theme logic
├── data.json                                     # Project metadata
├── manifest.webmanifest                          # Web app manifest
├── robots.txt                                    # Search engine crawler rules
├── sitemap.xml                                   # Site map
└── *.png / *.jpg / *.jpeg / *.avif / *.mp4       # Story images and news bulletin video
```

## Running Locally

No build step or dependencies are required.

1. Clone the repository:
   ```bash
   git clone https://github.com/SurajAd57/Namma-News.git
   cd Namma-News
   ```
2. Open `index.html` directly in your browser, or serve the folder with any static server:
   ```bash
   python -m http.server 8000
   ```
   Then visit `http://localhost:8000`.
