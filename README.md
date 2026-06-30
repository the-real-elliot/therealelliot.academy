# Rebellion Academy — fsociety Edition

A static cybersecurity learning platform styled after **Mr. Robot / Elliot Alderson**.
Pure HTML / CSS / vanilla JS — drop it in any GitHub Pages repo and it works.

## What's in this build

- **Animated CRT boot screen** (BIOS → kernel → "hello friend." → enter app)
- **Mr. Robot red theme** with scanlines, glitch, glow, vignette
- **22 modules / 50 lessons** with command examples & outputs
- **NEW — Module 22: "Mr. Robot — The Elliot Alderson Files"** (12 lessons)
  Steel Mountain Raspberry Pi, Five/Nine, Bluetooth keyboard hijack, Susan
  Jacobs smart-home, Ron's Coffee Tor deanon, Whonix OPSEC, Volatility forensics,
  and the full fsociety / E Corp cast.
- **22 interactive labs** — mission-based Kali terminal simulations,
  including 5 new Mr. Robot themed missions (Krista's boyfriend, Steel Mountain,
  Five/Nine encryption, the warden's Bluetooth keyboard, Susan Jacobs' smart home).
- **Free-form terminal playground** (type `help`)
- Progress + XP saved in `localStorage`

## Files

```
index.html   page shell + boot overlay
boot.js      boot-screen animation
style.css    red Mr Robot theme + CRT overlays
data.js      core 21 modules + lessons
labs.js      core lab scenarios
mrrobot.js   Mr. Robot module + Elliot-themed labs (bonus)
app.js       SPA router / lesson + terminal engine
.nojekyll    tells GH Pages to serve files as-is
```

## Deploy to GitHub Pages

1. Create a new repo on GitHub (e.g. `rebellion-academy`).
2. Upload every file from this folder to the repo root.
3. **Settings → Pages → Build and deployment**
   - Source: **Deploy from a branch**
   - Branch: `main` / `(root)` → **Save**
4. Wait ~30s. Your site is live at
   `https://<your-username>.github.io/<repo-name>/`

The `.nojekyll` file is included so GitHub Pages serves everything literally.

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

Or just double-click `index.html`.

## Press any key to skip the boot screen.

## Legal

Educational / authorized testing only. Don't be a script kiddie.
