# Jeremiah Albert — 3D portfolio

Personal portfolio built with React, Three.js and React Three Fiber. The hero is a 3D keyboard where each key is a skill: hover or press a key to read what I've done with it.

## Run it locally

```bash
npm install
npm run dev
```

Then open the address Vite prints (usually http://localhost:5173).

## Build

```bash
npm run build
```

The finished site goes into `dist/`.

## Deploy on Vercel

1. Push this folder to a GitHub repository.
2. On vercel.com, choose **Add New → Project** and import the repository.
3. Vercel detects Vite. Keep the defaults (build command `npm run build`, output folder `dist`) and deploy.

## Where things live

| File | What it holds |
| --- | --- |
| `src/data.js` | All the content: skills, projects, milestones, social links. Edit this first. |
| `src/Keyboard3D.jsx` | The 3D scene: keys, lighting, shadows and the camera that follows the mouse. |
| `src/App.jsx` | Page layout and sections. Loads the 3D keyboard lazily, and shows a flat keyboard where WebGL isn't available. |
| `src/art.js` | Inline SVG icons and project preview drawings. |
| `src/styles.css` | All styling, with light and dark themes. |
| `src/logos/` | Tech logos from [Devicon](https://devicon.dev) (MIT licence). |
| `public/` | Photos. |

## Adding a skill

Drop the logo SVG into `src/logos/`, import it at the top of `src/data.js`, and add an entry to `skills`. The keyboard lays keys out in rows of five, so it grows by itself.
