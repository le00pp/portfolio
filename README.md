# Portfolio

Two designs, one set of photos and texts. Everything you edit is in the `content` folder, and each change shows on both sites.

- Site 1, full page: `/`
- Site 2, console home screen: `/ds/`

## Add a project

1. In `content/projets`, make a new folder. Its name becomes the web address, so use lowercase letters and hyphens: `ma-serie`.
2. Drop your photos in it (JPG, PNG or WebP, not HEIC). They appear in file name order: `01.jpg`, `02.jpg`, and so on.
3. Copy `projet.md` from another project into it and change the text.

```yaml
---
titre: Ma série
date: 2026-12-01
lieu: Lyon
resume: Une phrase qui présente la série.
couverture: 01.jpg   # optional, the first photo is used without it
vedette: true        # true = shown large on the home page
credits:
  - role: Photographie
    nom: Votre Nom
---

Le texte de la série.
```

If a value contains a colon, put it in quotes: `titre: "Paris : la nuit"`.

To add photos to an existing project, drop them in its folder. To remove a project, delete its folder.

## Change the other texts

| File | What it holds |
| --- | --- |
| `content/site.md` | Your name and tagline |
| `content/contact.md` | Email and links |
| `content/materiel.md` | Gear list |
| `content/a-propos.md` | About page |

## Photos and privacy

The published pages use resized copies without location data. The original files are different: in a public GitHub repo, anyone can download them with everything they contain. Export resized photos without location data (about 2500 px on the long side) before you add them.

## See the site on your computer

You need [Node.js](https://nodejs.org). In this folder:

```
npm install
npm run dev
```

Then open http://localhost:4321/portfolio/

## Publish

Each push to the `main` branch publishes the site. The first time, open the repo on GitHub and set Settings > Pages > Source to "GitHub Actions".

If the repo is renamed or you use your own domain, change `site` and `base` in `astro.config.mjs`.

## Change the look

Colours and spacing are at the top of `src/styles/site.css` (site 1) and `src/styles/console.css` (site 2). Icon colours are in `src/components/ds/apps.ts`.
