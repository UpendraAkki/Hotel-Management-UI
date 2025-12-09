# Shadow Kit – React Vite Dashboard

Modern dashboard UI built with React, Vite, Tailwind CSS, Recharts, Framer Motion, and lucide-react icons. It includes animated KPIs, interactive charts, product and order tables, modals, and light/dark mode toggling out of the box.

## Preview

![Shadow Kit dashboard preview](./public/preview.png)

- Interactive preview: [Gemini share link](https://gemini.google.com/share/506d8ac24bc6)

## Features

- Dashboard KPIs with animated counters and status pills
- Sales, revenue, and order visualizations (area, bar, and pie charts via Recharts)
- Products and orders tables with filters, badges, and action menus
- Product editing modal and settings modal with dark-mode toggle
- Responsive layout with Tailwind CSS and Framer Motion micro-interactions

## Tech Stack

- React 19 + Vite 5
- Tailwind CSS 3
- Framer Motion for animation
- Recharts for data visualization
- lucide-react icon set

## Getting Started

Prerequisites: Node.js 18+ and npm.

```bash
git clone https://github.com/<your-username>/Hotel-Management-UI.git
cd Hotel-Management-UI
npm install
npm run dev
```

The dev server runs on `http://localhost:5173` by default.

### Available Scripts

- `npm run dev` – start the Vite dev server
- `npm run build` – production build
- `npm run preview` – preview the production build
- `npm run lint` – run ESLint

## Project Structure

```
public/preview.png        # Dashboard preview image
src/main.jsx              # App entry
src/App.jsx               # Dashboard UI (charts, tables, modals)
src/index.css             # Tailwind layer setup
tailwind.config.js        # Tailwind config
vite.config.js            # Vite config
```

## Deployment

```
npm run build
```

This outputs static assets in `dist/` that can be deployed to any static host (Netlify, Vercel, GitHub Pages, etc.).

## Contributing

Issues and pull requests are welcome. Feel free to fork the project, adapt it for your use case, and open a PR if you’d like changes merged upstream.

## License

MIT. Please add a `LICENSE` file when publishing.
