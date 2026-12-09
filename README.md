# Portfolio
A website showcasing some of my work as a software engineer. The app lives in `react-app/`.

## Running locally

You need Node.js and npm. The site builds with Node 22.

1. Go to the app folder with `cd react-app`.
2. Install the dependencies with `npm install`.
3. Start the dev server with `npm start`. It serves the site at `http://localhost:3000`.

Run `npm run build` to create a production build in `react-app/build/`.

## Deployment

GitHub Actions builds the app and deploys it to the `gh-pages` branch whenever
changes are pushed to `master` (including merged pull requests). The repository's
GitHub Pages source should be configured to deploy from the `gh-pages` branch root.
