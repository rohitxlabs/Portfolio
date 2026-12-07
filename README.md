# 3D Desk Scene

An interactive 3D night-desk hero built with React, three.js (react-three-fiber), GSAP and Lenis.

## Run
```
npm install
npm run dev      # opens http://localhost:3000
npm run build    # production build in dist/
```

## What it does
- Click the lamp: lights on/off (with the computer off, scrolling stops until you turn it back on)
- Pull cord (top right): lights off + menu
- Click a book (desk or shelf): it slides out and opens as a flip-book
- Drag the mug, plant or mouse
- Click the monitor: "Debug Run" platform game (arrow keys + Space, on-screen pad on phones)
- "Résumé" buttons: the camera zooms into the monitor and shows the résumé
- Scroll: the camera steps into the screen

## Make it yours
All text is sample content. Change it in one place:

- `src/data.ts` - name, role, links, résumé paths, book text, projects, the code typed on the monitor
- `public/resume-sde.pdf`, `public/resume-ml.pdf` - your résumé PDFs
- `public/images/resume-*.png` - image of page 1 of each résumé (shown on the monitor)
- `public/images/profile.png` - your photo (About page of the book)
- `public/images/project-*.png` - project screenshots
- `public/favicon.png`

## Files
- `src/App.tsx` - page shell, state and the scroll camera
- `src/scene/DeskScene.tsx` - the 3D scene
- `src/scene/platformGame.ts` - the game drawn on the monitor
- `src/components/PullCord.tsx`, `src/components/ResumeBook.tsx`
- `public/models/night-desk.glb` - the desk model
# Portfolio
