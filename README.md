<!-- rblvince showcase README: the "film sheet". Same sections, same order, in every project. -->
<p align="center">
  <img src="docs/brand/banner.png" alt="Shot Atlas: every camera shot, and the feeling it tells" width="100%">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Express-5-3446c4" alt="Express 5">
  <img src="https://img.shields.io/badge/Prisma-7-3446c4" alt="Prisma 7">
  <img src="https://img.shields.io/badge/MySQL-8-3446c4" alt="MySQL 8">
  <img src="https://img.shields.io/badge/tests-61_passing-1e7a4f" alt="61 tests passing">
  <img src="https://img.shields.io/badge/photos-CC0-3a4166" alt="Photos CC0">
</p>

> **Logline.** The REST API behind a catalogue of 50 film shots: anyone can browse them by family, equipment or text, and only the owner, signed in with Auth0, can add, edit, delete or re-frame them.

## On screen

The backend of *Atlante delle inquadrature*. The interface lives in [shot-atlas-react](https://github.com/rblvince/shot-atlas-react).

| Method | Path | Who | What |
|---|---|---|---|
| GET | `/families` | anyone | the five families, with how many shots each has |
| GET | `/shots?family=&equipment=&q=&page=` | anyone | the catalogue, 12 per page, as `{ page, pages, total, results }` |
| GET | `/shots/:id` | anyone | one shot with its family |
| POST | `/shots` | owner | create a shot |
| PATCH | `/shots/:id` | owner | edit a shot |
| PUT | `/shots/:id/frame` | owner | upload its frame (PNG, JPEG or WebP, max 2 MB) |
| DELETE | `/shots/:id` | owner | delete it, and its uploaded frame |

Every error has the same shape: `{ "error": "Invalid equipment", "status": 400 }`.

The frames are static files: `/frames/<slug>.jpg` (1280 px), `/frames/640/<slug>.jpg` (the copy for small slots) and `/uploads/…` for the owner's own frames.

## Cast

| Role | Technology |
|---|---|
| Server | Node, Express 5 (ES modules) |
| Data | MySQL 8, Prisma 7 with the MariaDB driver adapter; 2 migrations and a seed |
| Auth | Auth0 access tokens checked by `express-oauth2-jwt-bearer`, plus an owner check |
| Uploads | multer in memory, file type read from the bytes |
| Protection | CORS for one origin, `express-rate-limit` on writes, `trust proxy` by hop count |
| Tests | `node:test`, no extra framework |

## Behind the scenes

- **Fail fast at startup.** `FRONTEND_URL`, the Auth0 settings and `TRUST_PROXY` are read and checked once when the server starts, so a typo stops it with the key's name instead of becoming a CORS or auth mystery later.
- **Writes go through three gates.** Rate limit, then a valid Auth0 token, then the token's `sub` must be the owner's: being logged in is not enough to change the catalogue.
- **An upload is what its bytes say.** The frame's type comes from its signature, never from the file name or the browser's claim; the file is checked in memory before anything is written, and only `public/uploads` is ever written or cleaned.
- **Validation at the boundary.** Query strings and bodies are parsed by small functions that return either clean data or an error message, so controllers never see raw input.
- **Frames are cached, uploads are not.** The atlas frames change only with a deploy, so the browser keeps them for a week; uploads can be replaced at any time and get no cache header. Every static file is sent with `nosniff`. `scripts/frame-variants.sh` rebuilds the 640 px copies after a photo changes.
- **The proxy is trusted by count.** Behind a host's proxy every request looks like it comes from one IP, which would make the rate limit useless. `TRUST_PROXY=1` trusts exactly one hop; `true` is refused, because it would let a client fake its IP.

## Shoot it yourself

```sh
pnpm install
cp .env.example .env              # then fill in the values
pnpm prisma migrate deploy        # create the tables
pnpm prisma generate              # build the Prisma client
pnpm prisma db seed               # 5 families, 50 shots, their frames
pnpm dev                          # http://localhost:3000
```

Needs Node, pnpm and a MySQL database. `.env.example` lists every key: `PORT`, `DATABASE_URL`, `FRONTEND_URL` (the React app's origin), `TRUST_PROXY` (empty in local dev) and the three Auth0 values, `AUTH0_AUDIENCE`, `AUTH0_ISSUER_BASE_URL` and `AUTH0_OWNER_SUB` (the owner's user id).

## Dailies

```sh
pnpm test    # node:test: 61 tests
```

They cover the Auth0 settings and the owner check, the body parsing, the frame type detection and file paths, the seed data (all 50 shots must pass the API's own validation), the slugs, the environment readers and the static-file headers.

## Credits

Written and directed by **Vincent** ([@rblvince](https://github.com/rblvince)), built with Claude Code as an AI pair programmer.
Final project of the Boolean full-stack course. Frame photos are CC0 from StockSnap and rawpixel, via Openverse; no license has been chosen for the code yet.

<p align="center"><img src="docs/brand/logo.png" alt="rblvince clapperboard mark" width="32"></p>
