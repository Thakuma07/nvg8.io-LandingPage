# NVG8.io Landing Page Recreation

A high-fidelity recreation of the **NVG8.io** landing page, featuring premium typography, a custom geometric navigation system, and a dynamic staggered icon carousel. Built with modern web standards and GSAP for silky-smooth animations.
<img width="1920" height="1080" alt="Screenshot (337)" src="https://github.com/user-attachments/assets/4b51cafc-9e1a-4470-b4eb-8c9126809521" />

## 🚀 Key Features

### 1. Dynamic Icon Carousel
- **Slotted Layout**: Uses a mathematical "parking slot" system to ensure icons of different aspect ratios (like the wide Ghost icon) never overlap.
- **GSAP Powered**: Orchestrated with Fisher-Yates shuffles and staggered animations for a non-repetitive, organic feel.
- **Visual Scale**: Large `18vw` height icons that anchor the landing page with a bold design statement.

### 2. Custom Geometric Navbar
- **Pill Shape**: Implemented using precise CSS `clip-path` for a unique chevron/pointy edge.
- **Interactive UI**: Staggered entrance animations and clean hover states for navigation links.
- **Separator System**: Custom vertical dividers and integrated dropdown menus.

### 3. Premium Typography & Branding
- **Custom Fonts**: Integration of *Oldschool Grotesk* for headlines and *Aeonik* for body/button text.
- **Tight Kerning**: Adjusted `line-height` and `letter-spacing` to match the exact aesthetic of the original site.
- **Exact Logo**: Uses refined SVG markup extracted directly from the original brand assets.

### 4. Entrance Reveal System
- **Phased Entrance**: Orchestrated reveal where the hero elements rise from the bottom while the navbar fades in seamlessly.
- **GSAP Timelines**: Coordinated sequence ensuring the background carousel only begins its infinite loop after the user has been introduced to the page.

## 🛠️ Technology Stack
- **HTML5**: Semantic structure.
- **Vanilla CSS**: Custom properties (variables), Flexbox, and Clip-paths.
- **GSAP (GreenSock Animation Platform)**: Handles all complex motion logic.
- **Lenis Smooth Scroll**: Integrated for a premium scrolling feel.

## 📂 Project Structure
- `index.html`: Main structure and SVG symbols.
- `styles.css`: Core design system, typography, and layout.
- `script.js`: Animation logic and Carousel engine.
- `assests/`: SVG icons and brand assets.

## 🏁 Getting Started
1. Clone the repository.
2. Open `index.html` in any modern browser.
3. Enjoy the animations!

---
*Created with focus on high-performance animations and exact visual replication.*
