# ![logo](logo.png) Otherworld Forest: Open Asset Store

🌐 **Live site:** https://rg100152.github.io/otherworld-forest-assets/

> Hand-painted 2D game asset library — 854 PNGs from **Joy & Dacco: The Otherworld Forest**.
> Free to use, remix, and redistribute (CC0 / MIT).

![Loading](screenshots/loading.gif)

## 🌟 Features

- 854 hand-painted PNG assets across 29 categories.
- 50 Crystal Guardian Bosses with 3 attack frames each.
- 50 Sacred Crystals, 16 Playable Heroes, 5 Realms.
- Environments, tunnels, underwater passages, enemies, Joy animations, Golden Bird frames, powerups.
- Transparent variants of every asset.
- Game-style 2D UI, zero backend, works offline (open `index.html`).
- Searchable gallery of all images.
- Loading animation with the project logo.

## 📸 Screenshots

### Home
![Home](screenshots/home.png)

### Gallery (all 854 images)
![Gallery](screenshots/gallery.png)

### Boss Detail
![Boss](screenshots/boss.png)

## 🚀 Quick Start

No build step needed. Just open `index.html` in any browser.

Or serve locally:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## 📁 Structure

```
├── index.html
├── logo.png
├── assets/            # 854 PNGs in 29 folders
├── assets.json        # generated catalog
├── styles/            # modular CSS
├── scripts/           # modular JS (incl. embedded catalog)
├── pages/             # category + detail pages
├── bosses/            # 48 auto-generated boss pages
├── downloads/         # asset pack ZIP
└── screenshots/       # README images
```

## 🛠 Tech

- Pure HTML, CSS, JavaScript. No framework, no backend.
- Pillow was used to scan assets and build the catalog.

## 📦 Installation

Clone the repository:

```bash
git clone https://github.com/Rg100152/otherworld-forest-assets.git
cd otherworld-forest-assets
```

No build step is required. Open `index.html` in a browser.

## 🧪 Usage

- Browse by category from the home page.
- Use the Gallery to search all 854 images.
- Click any card to view details and download the PNG.

## 🤝 Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Pull requests are welcome.

## 📜 License

This project is released under the MIT License. See [LICENSE](LICENSE).

The assets are CC0 / MIT — free to use, remix, redistribute.

## 👨‍💻 Developer

**Raj Gautam**

## 📬 Contact

Open an issue on GitHub for questions or suggestions.
