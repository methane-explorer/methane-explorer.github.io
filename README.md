# Methane Algorithm Explorer

**Live portal: https://methane-explorer.github.io/methane-explorer/**

Discover and compare open-source methane data processing algorithms - plume detection, concentration retrieval (XCH4), flux estimation, inversion modeling, sensor calibration/validation, and data fusion - across satellite (TROPOMI, GOSAT, MethaneSAT, EMIT, PRISMA), airborne (AVIRIS-NG/GAO), and ground-based platforms.

## What's inside

- **Curated catalog entries**, every one pointing to a real, publicly accessible code repository (GitHub / GitLab / Zenodo)
- **Verified sources**: all repository URLs, paper URLs, DOIs, citations, dataset links, licenses, and metadata were checked against live sources (GitHub/GitLab APIs, doi.org, journal pages)
- **Live stats**: stars, forks, and last-push dates auto-refresh hourly in the browser from the GitHub/GitLab APIs, with graceful fallback to the bundled verified values
- **Filters & views**: filter by resolution, processing type, instrument, and data availability; card and table views; full-text search; per-repo detail panel with methodology, citation, and dataset links

## Tech stack

React 18 + TypeScript + Vite + Tailwind CSS. Fully static - no backend.

## Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build to dist/
npx tsc -b       # typecheck
```

## Deployment

Pushes to `main` deploy automatically to GitHub Pages via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

## Adding a catalog entry

Add an object to [`src/data/repos.ts`](src/data/repos.ts) conforming to the `Repo` interface in [`src/data/types.ts`](src/data/types.ts). Please keep the catalog's standard: verify the repository exists, the DOI resolves, and the citation matches the actual paper before submitting a PR.

## Author & Contact

Built by **Sharad Gupta**.

- GitHub: [@sharadgupta27](https://github.com/sharadgupta27)
- LinkedIn: [in/sharadgupta27](https://www.linkedin.com/in/sharadgupta27/)
- Email: [sharadgupta27@gmail.com](mailto:sharadgupta27@gmail.com)
