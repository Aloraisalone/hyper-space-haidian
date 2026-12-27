# Hyper Space · Haidian Foreign Language School

Explore a pixel-art campus on both banks of the Nanhan River in Beijing. Walk from the east gate to the library, cross the footbridge, and follow the south bank to the basketball courts.

![Isometric view of the two halves of the campus, linked by a bridge across the river](docs/haidian-campus.png)

## Explore the campus

Choose from **33 destinations**, including 26 buildings. Open a place card to see its illustration and, where available, a campus photograph. The guided tour connects landmarks on both sides of the river.

| East gate | Campus bridge | Running track and football pitch |
| :---: | :---: | :---: |
| ![East gate](public/assets/coherent/portrait-main-gate-v1.png) | ![Campus bridge](public/assets/coherent/portrait-river-bridge-v1.png) | ![Running track and football pitch](public/assets/coherent/portrait-athletics-field-v1.png) |

## Run locally

Install [Node.js](https://nodejs.org/) 22.13 or later. From the repository root, run the following commands.

```sh
npm --prefix base ci --ignore-scripts --no-audit --no-fund
npm start
```

Open [the campus in your browser](http://127.0.0.1:4290/), choose a character and save your outfit. You can explore as a guest without an account.

| Action | Controls |
| --- | --- |
| Walk | WASD or arrow keys |
| Pan the map | Click and drag |
| Inspect a place | Select a building or landmark |
| Follow a route | Choose a destination and start the guided tour |

## Characters

Pick a starting outfit and customize your character. The preview shows how each outfit looks from all eight walking directions.

<img src="public/assets/avatars-v3/eight-view-board-v3.png" alt="Four character outfits shown from eight directions" width="576">

## Development

Edit [the building definitions](data/haidian-architecture.json) or [the layout generator](scripts/prepare-haidian-data.mjs) to change the campus. Rebuild the scene after geometry changes so the artwork, depth map and walking routes stay aligned.

| Command | Purpose |
| --- | --- |
| `npm run build` | Generate campus data, scene tiles and landmark illustrations |
| `npm test` | Run the regression suite |
| `npm run verify` | Check 66 routes to and from the gate and validate the scene files |
| `npm run photos:publish` | Verify local photos and rebuild the photo index offline with Python 3 |\n
