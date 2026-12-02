<p align="center">
  <img src="assets/banner.svg" alt="Matthew24dev: backend, databases, networking" width="100%">
</p>

<div align="center">

[![live](https://img.shields.io/badge/live-matthew--portfolio--tdul.onrender.com-22d3ee?style=flat-square&labelColor=0a1218)](https://matthew-portfolio-tdul.onrender.com)
[![github](https://img.shields.io/badge/github-Matthew24dev-22d3ee?style=flat-square&labelColor=0a1218&logo=github&logoColor=white)](https://github.com/Matthew24dev)
[![mail](https://img.shields.io/badge/mail-matthewmurdock0624%40gmail.com-22d3ee?style=flat-square&labelColor=0a1218&logo=gmail&logoColor=white)](mailto:matthewmurdock0624@gmail.com)
![hosting](https://img.shields.io/badge/hosted_on-Render-22d3ee?style=flat-square&labelColor=0a1218)
![status](https://img.shields.io/badge/status-open_to_client_projects-22d3ee?style=flat-square&labelColor=0a1218)

Multi-paradigm developer writing reliable software across languages, and learning something new every day.

</div>

---

## `$ whoami`

```text
name ....... Matthew
age ........ 21
studying ... B.Tech Computer Science (4th year)
focus ...... APIs, databases, full-stack, networking
status ..... open to client projects
mode ....... learning something new every day
```

I build backend APIs, database architectures and full-stack software. I use whatever language fits the job, and I'm always picking up new ones.

---

## `$ ls stack/`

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
Java  Python  JavaScript  Node.js  SQL  HTML/CSS  C  C++  C#  PHP  ...and more
```

---

## `$ ls services/`

| Service | What it covers |
| :--- | :--- |
| Backend APIs | Custom APIs and server-side logic |
| Database design | Database architecture and SQL |
| Full-stack builds | Front end and back end delivered together |
| Networking & VPN | Protocol and networking work |

---

## `$ cat experience.md`

### Independent client projects
`freelance · private clients`

Custom backend APIs, database architectures and full-stack software for private clients.

> [!IMPORTANT]
> Client names and source code are covered by NDAs, so I can't share them publicly. I'm happy to talk about architecture and approach in general terms.

### Alpha V2Ray VPN & Lemon VPN
`consumer VPN apps · previously on Google Play Store`

Development and protocol/networking work on both apps. Both used to be on the Google Play Store.

---

## `$ ls clients/`

The same small health-check tool, written once per language. Each one requests `/healthz`, prints the status and latency, and exits `0` on HTTP 200. The website's **Code** page (`/#code`) loads these files straight from this repo.

| Language | File |
| :--- | :--- |
| Python | [`clients/python/ping.py`](clients/python/ping.py) |
| Java | [`clients/java/Ping.java`](clients/java/Ping.java) |
| JavaScript | [`clients/node/ping.js`](clients/node/ping.js) |
| PHP | [`clients/php/ping.php`](clients/php/ping.php) |
| C | [`clients/c/ping.c`](clients/c/ping.c) |
| C++ | [`clients/cpp/ping.cpp`](clients/cpp/ping.cpp) |
| C# | [`clients/csharp/Program.cs`](clients/csharp/Program.cs) |
| SQL | [`clients/sql/uptime.sql`](clients/sql/uptime.sql) (uptime queries) |
| HTML / CSS / JS | [`index.html`](index.html), [`css/style.css`](css/style.css), [`js/app.js`](js/app.js) (the website) |

```bash
python3 clients/python/ping.py
```

Run commands for every language are in [`clients/README.md`](clients/README.md).

---

## `$ cat brief.txt`

```text
If you want to work together, send me:

  1. what you want built, and who it is for
  2. the stack or hosting you already use
  3. your timeline
  4. any confidentiality requirements
```

The fastest way is the Client Query chat on the live site, or email.

---

## `$ cat site.txt`

- Black and cyan theme with a star background
- Big cards on the home screen that open in-site pages: `/#about` `/#stack` `/#services` `/#work` `/#code` `/#contact`
- Command menu: press `/` or `Ctrl+K` (or tap the button) to jump to any page or run an action
- A Code page with a tab per language that loads the source files live from this repo
- "Client Query" chat box with quick replies and a contact form that sends to my email through [FormSubmit](https://formsubmit.co), so no backend is needed
- A footer line that shows whether the server is online and how fast it answered
- No framework, no build step: plain HTML, CSS and JavaScript
- Runs on Render as a small Node server that pings itself to stay awake

| Route | Returns |
| :--- | :--- |
| `/` | `index.html` |
| `/css/*` `/js/*` `/assets/*` | static files |
| `/healthz` | `ok` (used by the pinger) |

---

## `$ tree`

```text
Matthew-Portfolio
├── .github
│   └── workflows
│       └── keepalive.yml   pings the Render service every 10 minutes
├── assets
│   └── banner.svg          banner image for this README
├── clients                 health-check client in several languages
│   ├── c
│   │   └── ping.c
│   ├── cpp
│   │   └── ping.cpp
│   ├── csharp
│   │   ├── Ping.csproj
│   │   └── Program.cs
│   ├── java
│   │   └── Ping.java
│   ├── node
│   │   └── ping.js
│   ├── php
│   │   └── ping.php
│   ├── python
│   │   └── ping.py
│   ├── sql
│   │   └── uptime.sql
│   └── README.md
├── css
│   └── style.css           site styles
├── js
│   └── app.js              router, starfield, chat, code viewer, command menu
├── index.html              site markup
├── package.json
├── README.md
└── server.js               static server + self-ping for Render
```

---

## `$ npm start`

```bash
git clone https://github.com/Matthew24dev/Matthew-Portfolio
cd Matthew-Portfolio
npm start
```

Open http://localhost:10000. The contact form won't work from a `file://` page, only from a real server or the live site.

<details>
<summary><b>deploy on Render</b></summary>

<br>

New → Web Service, pick this repo, then:

| Setting | Value |
| :--- | :--- |
| Runtime | Node |
| Branch | main |
| Build Command | `npm install` |
| Start Command | `npm start` |
| Health Check Path | `/healthz` |
| Instance Type | Free |

`server.js` pings its own `/healthz` every 10 minutes, and `keepalive.yml` pings it from GitHub Actions on the same schedule.

Free web services still spin down after 15 minutes without traffic and share 750 free hours a month, so this keeps it awake but can't guarantee it.

To stop commits to `clients/` and the README from triggering a redeploy, add `clients/**` and `README.md` as ignored paths under Settings → Build & Deploy → Build Filters.

</details>

<details>
<summary><b>contact form setup</b></summary>

<br>

The first time someone submits the form, FormSubmit emails an activation link to my inbox. I confirm it once, and after that every message arrives normally.

</details>

---

## `$ ping matthew`

| Channel | Link |
| :--- | :--- |
| Email | [matthewmurdock0624@gmail.com](mailto:matthewmurdock0624@gmail.com) |
| GitHub | [@Matthew24dev](https://github.com/Matthew24dev) |
| Site | [matthew-portfolio-tdul.onrender.com](https://matthew-portfolio-tdul.onrender.com) |

```text
64 bytes from matthew: reply=ok time=fast
```

<sub>© Matthew24dev. Please don't reuse the text or project descriptions.</sub>