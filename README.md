<p align="center">
  <img src="assets/banner.svg" alt="Matthew24dev: backend, databases, networking" width="100%">
</p>

<div align="center">

[![live](https://img.shields.io/badge/live-matthew24dev.github.io-22d3ee?style=flat-square&labelColor=0a1218)](https://matthew24dev.github.io)
[![github](https://img.shields.io/badge/github-Matthew24dev-22d3ee?style=flat-square&labelColor=0a1218&logo=github&logoColor=white)](https://github.com/Matthew24dev)
[![mail](https://img.shields.io/badge/mail-matthewmurdock0624%40gmail.com-22d3ee?style=flat-square&labelColor=0a1218&logo=gmail&logoColor=white)](mailto:matthewmurdock0624@gmail.com)
![status](https://img.shields.io/badge/status-open_to_client_projects-22d3ee?style=flat-square&labelColor=0a1218)

Multi-paradigm developer writing reliable software across languages, and learning something new every day.

</div>

---

## // whoami

```text
$ whoami
matthew

$ cat profile.txt
age ........ 21
education .. B.Tech Computer Science (4th year)
focus ...... APIs, databases, full-stack, networking
mode ....... learning something new every day
```

---

## // stack

<p>
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" alt="Java" title="Java" width="44" height="44">&nbsp;&nbsp;
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" alt="Python" title="Python" width="44" height="44">&nbsp;&nbsp;
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" alt="JavaScript" title="JavaScript" width="44" height="44">&nbsp;&nbsp;
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" alt="Node.js" title="Node.js" width="44" height="44">&nbsp;&nbsp;
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg" alt="C" title="C" width="44" height="44">&nbsp;&nbsp;
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg" alt="C++" title="C++" width="44" height="44">&nbsp;&nbsp;
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg" alt="C#" title="C#" width="44" height="44">&nbsp;&nbsp;
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg" alt="PHP" title="PHP" width="44" height="44">&nbsp;&nbsp;
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" alt="HTML" title="HTML" width="44" height="44">&nbsp;&nbsp;
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" alt="CSS" title="CSS" width="44" height="44">
</p>

```text
Java · Python · JavaScript · Node.js · SQL · HTML/CSS · C · C++ · C# · PHP · and more
```

The list is a snapshot. Languages and tools get added as I learn them.

---

## // experience

### Independent client projects
`freelance · private clients`

Custom backend APIs, database architectures and full-stack software built for private clients.

> [!IMPORTANT]
> **Confidentiality.** Client identities and proprietary source code are protected under NDAs and cannot be shared publicly. Architecture and approach can be discussed in general terms.

### Alpha V2Ray VPN & Lemon VPN
`consumer VPN apps · previously on Google Play Store`

Development and protocol/networking contributions to both apps. Both were previously available on the Google Play Store.

---

## // this site

- Black and cyan theme with a canvas starfield (static for anyone with reduced motion on)
- Big-card home screen that opens in-site pages through hash routing: `/#about` `/#stack` `/#work` `/#contact`
- "Client Query" chat widget with quick replies and a contact form that posts with `fetch()` to [FormSubmit](https://formsubmit.co), so inquiries land in email with no backend
- No framework, no build step. Only Google Fonts (Inter, JetBrains Mono)
- Runs as a plain static site (GitHub Pages or a Render Static Site), or as a small Node server on Render with a built-in keep-alive pinger

```text
matthew24dev.github.io
├── .github
│   └── workflows
│       └── keepalive.yml   pings the Render service every 10 minutes
├── assets
│   └── banner.svg          README header image
├── index.html              the whole site: HTML + CSS + JS
├── package.json
├── README.md               you are here
└── server.js               static server + self-pinger for Render
```

---

## // run it

```bash
git clone https://github.com/Matthew24dev/matthew24dev.github.io
cd matthew24dev.github.io
npm start
```

Open http://localhost:10000. Or run `python -m http.server 8000` for a plain static server. The contact form only works from the live site or a real server, not from a `file://` page.

<details>
<summary><b>deploy to GitHub Pages</b></summary>

<br>

1. Create a public repo named exactly `matthew24dev.github.io`
2. Put `index.html` in the root of the `main` branch
3. **Settings → Pages**: source `Deploy from a branch`, branch `main`, folder `/ (root)`
4. Wait a minute or two. The site goes live at https://matthew24dev.github.io

</details>

<details>
<summary><b>deploy to Render</b></summary>

<br>

**Static Site** (free, no spin-down, no pinger needed): New → Static Site, pick this repo, Build Command `echo "no build"`, Publish Directory `.`

**Web Service** (built-in pinger): New → Web Service, pick this repo, Runtime `Node`, Build Command `npm install`, Start Command `npm start`, Health Check Path `/healthz`, Instance Type `Free`.

`server.js` pings its own public `/healthz` every 10 minutes, and `.github/workflows/keepalive.yml` pings it from GitHub Actions on the same schedule. Put your real `onrender.com` address in the workflow file.

Free web services still spin down after 15 minutes without traffic and share 750 instance hours per month across the workspace, so none of this is a hard guarantee. Use one option or the other.

</details>

<details>
<summary><b>customize</b></summary>

<br>

| What | Where |
| :--- | :--- |
| Accent colour and palette | `:root` variables in `index.html` (`--acc`, `--bg`, `--card`, `--line`) |
| Remove the cyan background glow | Delete the `body::before` block in `index.html` |
| Star count | The `4800` in `build()` in `index.html`. Bigger number, fewer stars |
| Add a page | Copy a `<section class="page" id="p-name" hidden>` block and add a card with `href="#name"` |
| Add an icon | Add a `<symbol>` to the sprite at the top of the body, then use `<svg class="i"><use href="#i-name"/></svg>` |
| Chat quick replies | The `REPLIES` object in the script |
| Form destination | The `ENDPOINT` constant in the script |
| Pinger interval | `PING_EVERY` in `server.js` and the cron line in `keepalive.yml` |

</details>

<details>
<summary><b>contact form setup</b></summary>

<br>

On the first submission FormSubmit emails an activation link to the destination address. Confirm it once (check spam) and every inquiry after that arrives in the same inbox.

</details>

---

## // contact

| Channel | Link |
| :--- | :--- |
| Email | [matthewmurdock0624@gmail.com](mailto:matthewmurdock0624@gmail.com) |
| GitHub | [@Matthew24dev](https://github.com/Matthew24dev) |
| Site | [matthew24dev.github.io](https://matthew24dev.github.io) |

```text
── EOF ──
```

<sub>Plain HTML, CSS and JS · hosted on GitHub Pages · © Matthew24dev. The structure is free to reference; the personal content (text, name, project descriptions) is not for reuse.</sub>