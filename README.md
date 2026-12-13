# Nandini Ganta | Portfolio

Personal portfolio site: projects, experience, skills, certificates and contact.
Plain HTML, CSS and JavaScript. No build step, no dependencies.

## What is in it

- Intro with a clear summary, status badge, call-to-action buttons, social links and a key-stats bar, over an animated starfield
- Sections in reading order: About, Projects (with screenshots), Experience, Skills (grouped), Education, Certifications and achievements, Contact
- A live ATS score calculator inside the AI Resume Analyzer project card
- Certifications show the first six, with a button to reveal the rest
- Social share card (`assets/og.jpg`) so links preview well on LinkedIn and chat apps
- Responsive from phone to desktop; respects `prefers-reduced-motion`

## Structure

```
index.html                       page content
css/style.css                    all styles
js/main.js                       animations and interactions
assets/Nandini_Ganta_Resume.pdf  the "Resume" download
assets/profile.jpg               photo in the intro circle
assets/portrait.jpg              photo in the About section
assets/projects/energy.jpg       screenshot of the EnergyIQ app
assets/og.jpg                    link preview image
favicon.svg
.nojekyll
```

## Photos

Replace `assets/profile.jpg` (square) and `assets/portrait.jpg` (portrait) to change the photos.
Until they exist the site shows your initials instead.

## Run locally

Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000
```

## Deploy with GitHub Pages

1. Push this folder to a GitHub repository (for a root URL, name it `gantaNandini.github.io`).
2. In the repository, open Settings, then Pages.
3. Under Build and deployment, choose Deploy from a branch, select `main` and `/ (root)`, and save.
4. The site goes live at `https://gantaNandini.github.io/` (or `/<repo-name>/` for any other repository name).

## Updating content

- Text, projects, certificates: edit `index.html`.
- Colors and fonts: the tokens at the top of `css/style.css`.
- Typed role phrases: `js/main.js`.
- Contact form: it opens the visitor's email app with the message filled in (a static site has no server to send mail). To receive messages directly, connect the form to a service such as Formspree.
