<p align="center">
  <img src="assets/banner.svg" alt="Matthew24dev: backend, databases, networking" width="100%">
</p>

<div align="center">

[![live](https://img.shields.io/badge/live-matthew--portfolio.onrender.com-22d3ee?style=flat-square&labelColor=0a1218)](https://matthew-portfolio.onrender.com)
[![github](https://img.shields.io/badge/github-Matthew24dev-22d3ee?style=flat-square&labelColor=0a1218&logo=github&logoColor=white)](https://github.com/Matthew24dev)
[![mail](https://img.shields.io/badge/mail-matthewmurdock0624%40gmail.com-22d3ee?style=flat-square&labelColor=0a1218&logo=gmail&logoColor=white)](mailto:matthewmurdock0624@gmail.com)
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

## `$ cat site.txt`

- Black and cyan theme with a star background
- Big cards on the home screen that open in-site pages: `/#about` `/#stack` `/#work` `/#contact`
- "Client Query" chat box with quick replies and a contact form that sends to my email through [FormSubmit](https://formsubmit.co), so no backend is needed
- One HTML file, no framework, no build step
- Runs on Render as a small Node server that pings itself to stay awake

---

## `$ tree`

```text
Matthew-Portfolio
├── .github
│   └── workflows
│       └── keepalive.yml   pings the Render service every 10 minutes
├── assets
│   └── banner.svg          banner image for this README
├── index.html              the whole site (HTML, CSS and JS)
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

`server.js` pings its own `/healthz` every 10 minutes, and `keepalive.yml` pings it from GitHub Actions on the same schedule. Put the real `onrender.com` address in the workflow file.

Free web services still spin down after 15 minutes without traffic and share 750 free hours a month, so this keeps it awake but can't guarantee it.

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
| Site | [matthew-portfolio.onrender.com](https://matthew-portfolio.onrender.com) |

```text
64 bytes from matthew: reply=ok time=fast
```

<sub>© Matthew24dev. Please don't reuse the text or project descriptions.</sub>