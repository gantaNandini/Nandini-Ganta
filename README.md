# Nandini Ganta | Portfolio

Personal portfolio site: projects, experience, skills, certificates and contact.
Plain HTML, CSS and JavaScript. No build step, no dependencies.

## What is in it

- Starfield hero with constellations that follow the cursor, glowing avatar ring, typed role line
- Sections: Who Am I, What I Do, Technical Arsenal (scrolling tech strip), Learning Journey, Experience, Proof of Expertise (certificates), Things I've Built (projects), contact form
- A live ATS score calculator inside the AI Resume Analyzer project card
- Scroll reveals, scroll-driven experience timeline, floating back-to-top button
- Respects `prefers-reduced-motion`

## Structure

```
index.html                       page content
css/style.css                    all styles
js/main.js                       animations and interactions
assets/Nandini_Ganta_Resume.pdf  the "View Resume" download
assets/profile.jpg               (optional) your photo for the hero circle
assets/portrait.jpg              (optional) your photo for the Who Am I card
favicon.svg
.nojekyll
```

## Add your photo

Drop square or portrait photos at `assets/profile.jpg` and `assets/portrait.jpg`.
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
