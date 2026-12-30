# Live Weather Forecast — Skycast

Skycast is a responsive weather dashboard built with React and Vite. It opens with a forecast for Rajampet, Andhra Pradesh, and provides current conditions, short and extended forecasts, weather charts, and practical summaries for a searched city or the user's current location.

## Features

- Search worldwide cities with autocomplete and revisit recent searches.
- View current conditions and details such as feels-like temperature, humidity, wind, pressure, visibility, UV index, cloud cover, and sunrise and sunset.
- Browse hourly and seven-day forecasts, including precipitation and wind information.
- Explore interactive charts for temperature, precipitation probability, humidity, and wind.
- Save favorite cities, compare forecasts, and receive forecast-based weather suggestions.
- Switch between Celsius and Fahrenheit, English and Telugu, and light and dark themes.
- Store preferences and saved cities in browser local storage; refresh forecasts manually or automatically every 15 minutes.
- Request browser geolocation only when the user chooses **Current location**.
- Use responsive layouts, loading feedback, and retry guidance when a weather request fails.

## Built with

- React 19 and Vite
- Tailwind CSS and custom CSS
- Recharts for forecast charts
- Framer Motion for animation
- Lucide React for icons
- Open-Meteo Geocoding and Forecast APIs for weather data

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Run locally

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## Production build

```bash
npm run build
npm run preview
```

The build command writes the static site to `dist/`. `npm run preview` serves that output locally for a production-build check. The production build was verified with `npm run build` while preparing this repository.

## Weather data and privacy

City search uses the [Open-Meteo Geocoding API](https://geocoding-api.open-meteo.com/v1/search). Current, hourly, and daily forecast data comes from the [Open-Meteo Forecast API](https://api.open-meteo.com/v1/forecast). These public requests do not require an API key, so the project does not need environment variables to run or deploy. Review [Open-Meteo's terms](https://open-meteo.com/en/terms) for attribution and licensing requirements, especially before commercial use. The app credits GeoNames data in its footer.

Browser location is requested only after the user selects **Current location**. Coordinates are used to request a forecast and are not sent to a project-owned backend. Saved preferences, recent searches, and favorite cities are stored in that browser's local storage.

## Deploy to Vercel

1. Push the project to GitHub when you are ready, then import the repository in [Vercel](https://vercel.com/new).
2. Use the project root as the root directory. Vercel should detect Vite automatically.
3. Set the build command to `npm run build` and the output directory to `dist`.
4. Use Node.js 20.19+ or 22.12+ for the build environment. No environment variables are required.
5. Deploy. The site is static, and the browser calls the Open-Meteo APIs directly.

## Project structure

```text
public/                 App icons and static assets
src/
  assets/               Images used by the app
  components/           Dashboard, forecast, chart, and UI components
  hooks/                Forecast loading and refresh lifecycle
  services/             Open-Meteo geocoding and forecast requests
  utils/                Weather codes, formatting helpers, and translations
  App.jsx               App state and dashboard composition
  App.css               Dashboard styling
  index.css             Global styles and Tailwind layers
  main.jsx              React entry point
index.html              Vite HTML entry point and page metadata
vite.config.js          Vite and React plugin configuration
```

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create the production bundle in `dist/` |
| `npm run preview` | Preview the production bundle locally |
| `npm run lint` | Run Oxlint |
