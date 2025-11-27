# Maximize Web Project — Landing Page

This is a simple, responsive landing page for *Maximize Web Project* (landing, custom websites, e-commerce).

How to preview locally

1. Open `index.html` in your browser:
```powershell
Start-Process "c:\Users\adilr\Desktop\web-dev-landing-page\index.html"
```

Build & dependencies

- The page uses plain HTML/CSS and Font Awesome. If you added Tailwind/Sass earlier, those are optional for development but not required to run the static site as-is.

Publish to GitHub Pages

1. Create a new repository on GitHub (for example `maximize-web-landing`).
2. In the project folder run:
```powershell
cd "c:\Users\adilr\Desktop\web-dev-landing-page"
git init
git checkout -b main
git add .
git commit -m "Initial landing page for Maximize Web Project"
# add your GitHub remote (replace URL below with your repo)
git remote add origin https://github.com/<your-username>/maximize-web-landing.git
git push -u origin main
```
3. On GitHub, go to Settings → Pages (or Settings → Code and automation → Pages) and set the source to the `main` branch, root folder. Save — your site will be published at `https://<your-username>.github.io/maximize-web-landing/`.

Using GitHub CLI (optional)

If you have `gh` installed, you can create the repo from the command line:
```powershell
gh repo create <your-username>/maximize-web-landing --public --source=. --remote=origin --push
```

If you want, I can initialize the repo and push for you if you share the repository URL or give permission to push. Otherwise follow the steps above to publish.
