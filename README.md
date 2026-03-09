# 🚀 Nova Portfolio — Dark Futuristic Developer Portfolio

A complete, production-ready developer portfolio website built with pure HTML, CSS, and JavaScript. No frameworks, no dependencies, no build step required.

---

## ✨ Features

### Design
- Dark futuristic / cyberpunk aesthetic
- Glassmorphism cards with backdrop blur
- Neon glow effects (blue, purple, cyan)
- Animated particle canvas background with connection lines
- Glitch text animation on hero name
- Rotating conic-gradient avatar ring
- Animated gradient borders
- Scrolling tech marquee banner
- Floating stat cards with CSS keyframe animation

### JavaScript Interactions
- Custom cursor with smooth lag ring + hover expand effect
- Typing animation cycling through 5 developer roles
- Scroll progress bar at top of page
- IntersectionObserver scroll reveal animations (fade up / left / right)
- Animated skill bars triggered on scroll
- Animated number counters on hero stats
- Project filtering by category (All / AI / Fullstack / Frontend / Design)
- Contact form with real-time validation and success state
- Navbar scroll effect (transparent → frosted glass)
- Mobile hamburger menu with overlay
- Parallax effect on hero visual
- Smooth scrolling for anchor links

### Pages
| Page | Description |
|------|-------------|
| `index.html` | Hero, skills grid, featured projects, experience timeline, CTA |
| `about.html` | Bio, animated skill bars, tech stack grid, full experience timeline |
| `projects.html` | 9 projects with JS category filter, hover overlays, tech tags |
| `contact.html` | Validated form, contact links, availability card, FAQ section |

---

## 📂 Project Structure

```
portfolio/
│
├── index.html          # Home page
├── about.html          # About page
├── projects.html       # Projects showcase
├── contact.html        # Contact form
│
├── css/
│   └── style.css       # All styles (1,639 lines)
│
├── js/
│   └── script.js       # All interactivity (402 lines)
│
└── assets/
    ├── images/         # Add your images here
    └── icons/          # Add your icons here
```

---

## 🚀 Getting Started

### Option 1 — Open Directly
Just double-click `index.html` in any browser. Works instantly, zero setup.

### Option 2 — Local Server (Recommended)
For best results (avoids CORS issues with fonts/assets):

```bash
# Using Python
python -m http.server 3000

# Using Node.js (npx)
npx serve .

# Using VS Code
# Install "Live Server" extension → right-click index.html → Open with Live Server
```

Then visit `http://localhost:3000`

---

## 🎨 Customization Guide

### 1. Personal Info
Search and replace across all HTML files:

| Placeholder | Replace With |
|-------------|-------------|
| `Alex Nova` | Your full name |
| `Alex` | Your first name |
| `NOVA` | Your logo/brand name |
| `hello@nova.dev` | Your email |
| `San Francisco, CA` | Your location |
| `alexnova` | Your username |
| `alexnova_dev` | Your Twitter handle |

### 2. Color Palette
Edit CSS variables in `css/style.css` (top of file):

```css
:root {
  --neon-blue:   #00d4ff;   /* Primary accent */
  --neon-purple: #b44dff;   /* Secondary accent */
  --neon-cyan:   #00fff7;   /* Highlight */
  --neon-pink:   #ff2d78;   /* Warning / special */
  --bg-void:     #020408;   /* Deepest background */
  --bg-deep:     #040d1a;   /* Card background base */
}
```

### 3. Typing Animation
In `js/script.js`, find the `phrases` array and edit:

```js
const phrases = [
  'Full Stack Developer',
  'AI Engineer',
  'UI/UX Designer',
  // Add your own roles here
];
```

### 4. Projects
In `projects.html`, each project card follows this structure:

```html
<div class="project-card-full" data-category="ai">
  <!-- data-category options: ai | fullstack | frontend | design -->
  <div class="p-thumb p-thumb-grad-1">
    <span>🧠</span> <!-- emoji icon -->
  </div>
  <div class="p-body">
    <div class="p-top">
      <span class="p-cat">AI · Fullstack</span>
    </div>
    <h3>Project Title</h3>
    <p>Project description...</p>
    <div class="skill-tags">
      <span class="tag tag-blue">React</span>
    </div>
    <div class="p-links">
      <a href="YOUR_GITHUB_URL" class="btn btn-secondary">Source</a>
      <a href="YOUR_LIVE_URL"   class="btn btn-primary">Live</a>
    </div>
  </div>
</div>
```

**Thumbnail gradients available:** `p-thumb-grad-1` through `p-thumb-grad-6`

### 5. Skill Bars
In `about.html`, adjust each bar's percentage:

```html
<div class="skill-bar-fill bar-blue" data-pct="96"></div>
<!-- data-pct = 0 to 100 -->
<!-- bar-blue | bar-purple | bar-cyan -->
```

### 6. Social Links
Replace `href` values on `.social-link` elements in each page's navbar/hero:

```html
<a href="https://github.com/YOUR_USERNAME" target="_blank" class="social-link">
```

### 7. Profile Avatar
Replace the emoji `🧑‍💻` in `.avatar-inner` / `.about-avatar-img` with an `<img>` tag:

```html
<div class="avatar-inner">
  <img src="assets/images/profile.jpg" alt="Alex Nova"
       style="width:100%;height:100%;object-fit:cover;border-radius:50%;" />
</div>
```

---

## 📱 Responsive Breakpoints

| Breakpoint | Layout |
|-----------|--------|
| `> 1100px` | Full desktop — hero stats visible |
| `900px – 1100px` | Tablet — single column hero, 2-col footer |
| `600px – 900px` | Mobile — hamburger menu, stacked layouts |
| `< 600px` | Small mobile — full-width buttons, 3-col tech grid |

---

## 🛠️ Tech Stack

| Technology | Usage |
|-----------|-------|
| HTML5 | Semantic markup, accessibility |
| CSS3 | Grid, Flexbox, Custom Properties, Animations, Backdrop Filter |
| Vanilla JavaScript | ES6+, IntersectionObserver, Canvas API, Fetch |
| Google Fonts | Orbitron (display), Syne (body), JetBrains Mono (code) |
| Canvas API | Animated particle background with WebGL-like effects |

**Zero external dependencies. Zero frameworks. Zero build tools.**

---

## ⚡ Performance Tips

- Fonts load from Google CDN with `preconnect` hints
- Canvas animation uses `requestAnimationFrame` (GPU-optimized)
- Scroll events use `{ passive: true }` listeners
- IntersectionObserver replaces scroll event listeners for reveals
- CSS animations prefer `transform` and `opacity` (compositor-only)

For production, consider:
```bash
# Minify CSS
npx clean-css-cli css/style.css -o css/style.min.css

# Minify JS
npx terser js/script.js -o js/script.min.js
```

---

## 📄 License

MIT License — free to use for personal and commercial projects. Attribution appreciated but not required.

---

## 🙋 Support

Found a bug or want a feature? Feel free to reach out via the contact form or open an issue.

---

*Built with 💙 by Alex Nova · Nova Portfolio v2.0*
