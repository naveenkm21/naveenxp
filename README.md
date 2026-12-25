# Naveen XP

**Live: https://naveenxp.vercel.app**

Portfolio of Naveen Kumar Mohanarajan (full-stack development, AI/ML, cloud and DevOps). It opens on a 3D bedroom at dusk; click the old computer and the camera pushes in to an XP-style desktop with my résumé, projects, GitHub, games and a guestbook.

Based on [Kayzee XP](https://github.com/lefotugrapher/kayzee-xp), designed and directed by Kshitiz "Kayzee" Mittal. The room, desktop and games are that project's work; the content, posters and project covers here are mine.

## Run it locally

```bash
cd site
node dev/server.mjs        # http://127.0.0.1:7500  (room at /room, admin at /admin)
```

`/?desktop` skips boot and login; `/?open=resume` (or `projects`, `github`, `snake` ...) opens a window directly.

## Where to change things

| What | File |
|---|---|
| Name, bio, contact links, projects | `site/data/site.json` (or the admin page) |
| On-screen résumé and About Me | `site/lib/resume-data.js` |
| Downloadable résumé | `Naveen_Kumar_Mohanarajan_Resume.pdf` in both `site/data/` and `site/room/` |
| Repositories in the GitHub window | `githubRepos` in `site/data/site.json` (or the admin page) |
| Project covers | `site/data/covers/` |
| Poster pop-ups and captions | `site/room/art/`, and `ART` in `site/room/room.js` |
| Posters on the wall (lit to match the room) | `site/room/wall/`, positions in `site/room/room.json` under `quads` |

## Hosting

Deploy with `cd site && npx vercel deploy --prod`. The bare address opens the room; `/?desktop` goes straight to the desktop.

Vercel: static files plus functions in `site/api`. Environment variables: `ADMIN_PASSWORD`, `SESSION_SECRET`, `BLOB_READ_WRITE_TOKEN`; optional `RESEND_API_KEY`, `CONTACT_TO`, `CONTACT_FROM`, `GITHUB_TOKEN` (only raises the GitHub rate limit).
