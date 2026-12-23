# Nitya Gosain | 3D Portfolio

An interactive 3D portfolio built with React Three Fiber. A floating laptop, project showcase, experience timeline and contact pedestals, all inside one WebGL scene.

## Features

- **Home:** a 3D laptop that runs my [2D portfolio](https://portfolio-2-0-sigma-nine.vercel.app/) live on its screen, plus a rotating portal "magic box"
- **Projects:** browse six projects with their summaries, tech stacks and GitHub links
- **Experience:** tabs for experience, education and achievements, and skills
- **Contact:** animated LinkedIn, GitHub and email models
- **Camera controls:** drag to rotate the scene, and click the spinning gem to focus
- **Performance aware:** resolution scales with frame rate, shadows switch off on slow devices, and later scenes load only when first opened
- **Mobile friendly fallback:** phone users can choose the 3D site or the 2D portfolio
- **Error handling:** a retry screen if 3D assets fail to load

## Tech stack

| Area | Tools |
| --- | --- |
| UI | React 18 |
| 3D | Three.js, React Three Fiber, drei |
| Animation | GSAP |
| Build | Vite 5 |
| Debugging | Leva, r3f-perf |

## Getting started

You need Node.js 18 or later and npm.

```bash
git clone <repository-url>
cd <repository-folder>
npm install
npm run dev
```

Vite prints the local URL and normally opens it in your browser.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the production site into `docs/` |
| `npm run preview` | Serves the production build locally |

## Project structure

```
├── src/
│   ├── App.jsx              # Mobile check and lazy loading of the 3D app
│   ├── DesktopCanvas.jsx    # Canvas, loader, error overlay, debug tools
│   ├── Experience.jsx       # Navigation, camera, lighting, scene switching
│   ├── homepage/            # Laptop and magic box
│   ├── projects/            # Project showcase
│   ├── experience/          # Timeline, education, achievements, skills
│   ├── contact/             # Contact scene
│   └── utils/               # Shared components and helpers
├── public/                  # Models, fonts, textures, favicons
├── docs/                    # Production build (generated)
└── vite.config.js
```

## Customising the content

| To change | Edit |
| --- | --- |
| Projects | `PROJECTS` in `src/projects/ProjectsScene.jsx` |
| Experience | `EXPERIENCE_GROUPS` and related data in `src/experience/ExperienceScene.jsx` |
| Contact links | `CONTACT_ITEMS` in `src/contact/ContactScene.jsx` |
| Embedded portfolio URL | `src/utils/constants.js` |

## Debug mode

Add `#debug` to the URL to open the Leva panel. From there you can enable orbit controls, show the performance monitor and adjust scene positions.

## Deployment

`npm run build` writes to `docs/` with relative asset paths, so it works from a sub-path. For GitHub Pages, commit the folder, then go to **Settings → Pages → Deploy from a branch** and pick your branch and `/docs`.

## Credits

- ["Computer Monitor Lowpoly Model"](https://sketchfab.com/3d-models/computer-monitor-lowpoly-model-1d4ee42eda804b02b05b63721921c1d7) by [Marco Zakaria](https://sketchfab.com/marcoZakaria), licensed under [CC BY 4.0](http://creativecommons.org/licenses/by/4.0/)
- The magic box is adapted from a [React Three Fiber example](https://codesandbox.io/s/drc6qg)

## Contact

- GitHub: [Nitya-003](https://github.com/Nitya-003)
- LinkedIn: [nitya-gosain1103](https://www.linkedin.com/in/nitya-gosain1103)
- Email: nityagosain@gmail.com

## License

The code is released under the [MIT License](LICENSE). Third-party assets keep their own licences.
