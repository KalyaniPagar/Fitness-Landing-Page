# GetFit's — Gym Website

A modern and fully responsive gym website built with **HTML**, **CSS**, and **JavaScript**. It showcases a fitness landing page with multiple sections: Home, Programs, Membership Plans, Blog, and Contact.

---

## Features

- Responsive layout that adapts from desktop down to small phones
- Collapsible mobile navigation (hamburger menu)
- Fitness Programs section
- Membership Plans cards
- Fitness Blog cards
- Contact form with JavaScript validation
- Fixed navigation bar
- Hover effects and interactive buttons
- Smooth navigation using anchor links

---

## Technologies Used

- HTML5
- CSS3 (Flexbox + media queries)
- JavaScript (ES6)
- Font Awesome Icons

---

## Responsive Design

The layout is responsive using a single breakpoint at `max-width: 768px`:

- Navigation collapses into a hamburger menu (`toggleMenu()` in `script.js`).
- Hero, contact, and footer sections stack vertically.
- Program, plan, and blog cards wrap and go full-width.
- Headings (including the logo) scale down to fit small screens.
- `overflow-x: hidden` prevents horizontal scrolling.

---

## Project Structure

```
Gym/
│
├── index.html
├── style.css
├── script.js
├── README.md
│
└── images/
    ├── men.png
    ├── trainer.png
    ├── dance.png
    ├── cardio.webp
    ├── heavy-weight.png
    ├── blog1.jpg
    ├── blog2.png
    └── blog3.png
```

---

## Website Sections

### Home
- Hero section with motivational fitness content
- Join Now button
- Attractive fitness image

### Programs
- Dance
- Cardio
- Heavy Weight Training

### Membership Plans
- Basic Package
- Premium Package
- Diamond Package

### Blog
- Fitness articles
- Read More links

### Contact
- Contact form
- JavaScript validation
- Success alert after form submission

---

## JavaScript Functionality

### Navigation Highlight
The active navigation link changes color when clicked, and the mobile menu closes automatically.

### Contact Form Validation
Checks that:
- The Name field is not empty
- The Number field is not empty
- Displays a thank-you message after a successful submission

---

## Getting Started

1. Clone or download this repository.
2. Open `index.html` in any web browser.

To test responsiveness, open your browser's DevTools device toolbar (`Ctrl + Shift + M`) and resize below 768px.
