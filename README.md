# CSAIR

Website for **CSAIR (Computer Systems and Artificial Intelligence Research)** at the Institute of Business Administration (IBA), Karachi.

## Local preview

```bash
python3 -m http.server 8000
```

Open [http://127.0.0.1:8000](http://127.0.0.1:8000).

## Structure

```text
.
├── assets
│   ├── brand                    # CSAIR SVGs (mark, wordmarks, full lockup)
│   │   ├── full-lockup.svg
│   │   ├── mark.svg
│   │   ├── wordmark-dark.svg
│   │   └── wordmark.svg
│   ├── fonts                    # Self-hosted Instrument Sans and IBM Plex Mono
│   │   ├── FONTS.md
│   │   ├── IBMPlexMono-LICENSE.txt
│   │   ├── IBMPlexMono-Regular.woff2
│   │   └── InstrumentSans.woff2
│   ├── people                   # Member photos
│   │   ├── muhammad_usman.webp
│   │   └── syedtaha.webp
│   ├── apple-icon.png
│   ├── favicon.svg
│   └── opengraph-image.png
├── css
│   └── style.css                # Layout and light/dark theme tokens
├── js
│   ├── projects.js              # GitHub repo listing for csair-iba
│   └── theme.js                 # System/light/dark theme switcher and mobile menu
├── people
│   └── index.html               # People page
├── projects
│   └── index.html               # Projects page
├── 404.html
├── favicon.ico
├── index.html                   # Home page
├── README.md
└── robots.txt
```
