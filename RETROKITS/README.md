 "RetroKits" | Classic Football Jerseys
 JUNIOR WEB DESIGNER PROJECT-1: Vintage Jersey E-Commerce Website

This project is a fully responsive, multi-page e-commerce website built with HTML5, custom CSS, and JavaScript, leveraging the Bootstrap 5 framework for fast, mobile-first development.

It’s themed around retro football kits — combining classic aesthetics with modern responsive design.

Project Structure:
RETROKITS/
│
├── index.html
├── cart.html
├── about.html
├── shop.html
├── faq.html
├── policy.html
├── product.html
├── product-details.html
├── search.html
│
├── includes/             <-- Reusable Components
│   ├── header.html
│   └── footer.html
│
├── css/
│   ├── index.css
│   ├── cart.css
│   ├── about.css
│   ├── shop.css
│   ├── faq.css
│   ├── policy.css
│   ├── product.css
│   ├── prod-det.css
│   ├── search.css
│   ├──header.css        <-- Header styles (navbar, dropdown)
│   └── footer.css       <-- Footer styles
|
├── js/
│   ├── script.js        <-- Imports all JS files
│   ├── cart.js
│   ├── product.js
│   ├── prod-det.js
│   └── search.js
│
└── assets/
   └──images              <-- Jerseys, Banners, Logo

 Installation Instructions

Clone or Download: Download all project files.

Open: Double-click any .html file (e.g., index.html) to preview the website locally.

 Customization Guide
 HTML (.html files)

Replace placeholder text, images, and links with your final retro kit details.

Update product cards, team sections, and contact form as needed.

 CSS (src/css/pages/style.css)

Modify CSS variables at the top (colors, typography, spacing).

The default palette uses white, gold, red, and black for a premium vintage feel.

Includes custom hover effects, animations, and subtle transitions.

 JavaScript (src/js/pages/script.js)

Controls product filtering, smooth scrolling, cart interactions, and form validation.

Modify selectors or event listeners if you rename elements or sections.

 Asset Requirements
Folder	Contents	Notes
images/	Product shots, hero banners, and background textures	Use retro jersey photos (e.g., Brazil ’94, Milan ’89, etc.)

 Deployment Steps

Upload the RETROKITS-WEBSITE folder (or its contents) to your hosting service (e.g., public_html).

Since all dependencies use CDNs, no additional setup is needed — the site is ready to go live.

 Developer Notes

Responsive Layout: Designed with Bootstrap grid classes (col-*, row, container-fluid).

E-Commerce Ready: Product cards, filtering, and cart structure prepared for backend integration.

Contact Form: Uses simple client-side validation; for real submissions, integrate Formspree or a PHP backend.

Design Style: Minimalist retro — white base, gold/red accents, bold typography, and vintage textures.

 Final Note

“RetroKits brings football history back to life — one jersey at a time.”