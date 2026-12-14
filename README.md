# Message Wall (WK6)

A minimal message wall built with **Node + Express**. Anyone who opens the page can post a line, and every viewer sees the new post within a few seconds. Messages are persisted to a local `data.json` file, so nothing is lost when the server restarts — no database required.

## Features

- `GET /` — static HTML page served from `public/`
- `GET /api/messages` — returns the full list as JSON
- `POST /api/messages` — appends a message (`{ "text": "..." }`)
- `GET /api/messages/:index` — returns one message (path-parameter route)
- `GET /api/search?q=hello` — keyword filter (query-parameter route)
- Client polls every 3 seconds, so other people's posts appear automatically

## Run it locally

```bash
npm install
node WK6.js
```

Then open <http://localhost:3000>.

## Notes

- `node_modules/` and `data.json` are listed in `.gitignore` and are intentionally not committed.
- GitHub Pages cannot host this: it needs a running Node process, not static files. Use a host that runs server code (Render, Railway, etc.) if you want a public URL.

## Structure

```
WK6.js              Express server and routes
public/index.html   The page and its client-side JS
package.json        Dependencies and start script
data.json           Created at runtime (git-ignored)
```
