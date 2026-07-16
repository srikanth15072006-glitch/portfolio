# S Srikanth - Personal Portfolio Website

A premium, production-ready, fully responsive glassmorphism-themed portfolio website tailored for software engineering students. Built entirely with clean semantic HTML5, modern CSS3 (with variables, CSS Grid, Flexbox, keyframe animations), and high-performance vanilla JavaScript.

No heavy build steps or npm installations are required, making it 100% portable and easy to host for free.

## ✨ Core Features
- **Modern Glassmorphic UI**: High-fidelity translucent panels, blurred backdrops, and interactive borders using HSL colors.
- **Deep Space Gradient Theme**: Beautiful, immersive background gradient with built-in dark/light mode toggle.
- **Interactive Canvas Particles**: High-performance background nodes that float and interact dynamically with mouse cursor movements.
- **Dynamic Typed Header**: Self-typing loop for highlighting academic and development roles in the hero banner.
- **Academic Timeline**: Structured chronological showcase of educational milestones with glowing hover nodes.
- **Interactive Competency Bars**: Dynamic progress bars that trigger growth animations when scrolled into viewport view.
- **Double Project Cards**: Glass cards containing custom SVG tech illustrations, zoom hover transitions, and dual CTA buttons.
- **Visual Resume Preview**: An elegant, structured HTML-coded resume sheet for quick profile screening, complete with PDF download capability.
- **Accessible Contact System**: Fully integrated form with floating label inputs, validation, and a custom toast notification alert system.
- **Liquid Scroll Tracking**: Real-time progress bar along the header navigation and automatic navigation link activation.
- **Custom Glowing Pointer**: Interactive outer ring cursor that scales and glows when hovering over clickable elements.

---

## 📂 Project Directory Structure
```
/
├── index.html                  # Core semantic layout markup
├── README.md                   # Setup and customization guide
├── css/
│   └── style.css               # Theme variables, custom styling & animations
├── js/
│   └── main.js                 # Theme toggles, particles, observers & toasts
└── assets/
    └── images/                 # Custom visual illustrations
        ├── profile-placeholder.svg
        ├── banking-project.svg
        └── face-grouping-project.svg
```

---

## 🚀 Quick Start
Because the site uses pure HTML, CSS, and JS, there are no compilers needed:

### Running Locally
1. Clone or download this project repository.
2. Double-click the `index.html` file to open it directly in any web browser.
3. For hot-reloading development, open the directory in VS Code, install the **Live Server** extension, click **Go Live** at the bottom-right corner, and access the port (typically `http://127.0.0.1:5500`).

---

## 🎨 Customization Guide

### 1. Modifying Text & Profiles
Open [index.html](file:///c:/Users/bhask/OneDrive/문서/Desktop/pot/index.html) and search for the corresponding text nodes to make simple edits:
- **Hero / Intro**: Lines 72–78 to edit name, description summary, and social links.
- **Timeline details**: Lines 137–167 to modify colleges, courses, or high school scores.
- **Contact Details**: Lines 264–294 to add your personal phone number, LinkedIn, and GitHub links.

### 2. Updating profile photos
- Place your photo file (e.g. `profile.jpg` or `profile.png`) inside the `assets/images/` folder.
- In `index.html`, search for `assets/images/profile-placeholder.svg` (around Line 93 and Line 116) and update the `src` attribute to point to your new image:
  ```html
  <img src="assets/images/profile.jpg" alt="S Srikanth Profile" class="profile-img" loading="lazy">
  ```

### 3. Modifying Typing Roles
In [js/main.js](file:///c:/Users/bhask/OneDrive/문서/Desktop/pot/js/main.js), search for `roles` (around Line 181) and edit the text array:
```javascript
const roles = ["Java Developer", "Web Developer", "Data Analyst"];
```

### 4. Updating Progress Bar Scores
To change the skill metrics percentage in `index.html`, update the class percentage text and the `data-percent` attribute in the skill wrapper:
```html
<div class="skill-info">
  <span class="skill-name">Java</span>
  <span class="skill-percentage">95%</span>
</div>
<div class="skill-bar-container">
  <div class="skill-bar" data-percent="95%"></div> <!-- Changes animated fill width -->
</div>
```

---

## 🌐 Free Deployment Instructions

### 1. GitHub Pages (Recommended)
1. Initialize a git repository and commit your files:
   ```bash
   git init
   git add .
   git commit -m "Initial commit of glassmorphic portfolio"
   ```
2. Create a new public repository on GitHub named `your-username.github.io`.
3. Push your local files to GitHub:
   ```bash
   git remote add origin https://github.com/your-username/your-username.github.io.git
   git branch -M main
   git push -u origin main
   ```
4. Visit `https://your-username.github.io` to view it live!

### 2. Netlify / Vercel (Drag-and-Drop)
- **Netlify**: Log in to Netlify. Go to **Sites**, and drag and drop your root project directory directly into the deployment upload box.
- **Vercel**: Install Vercel CLI via terminal and type `vercel` in the project root, or connect your GitHub repository directly to Vercel's online dashboard.
