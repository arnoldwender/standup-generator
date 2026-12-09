# :briefcase: Standup Generator

**Generate fake standup meeting updates that sound convincingly productive.**

Built by [Arnold Wender](https://arnoldwender.com)

[:rocket: Live Demo](https://standup-generator.netlify.app)

![Screenshot](./screenshot.png)

## Features

- Buzzword density slider — from "almost believable" to "full corporate meltdown"
- 6 developer roles with tailored jargon (Frontend, Backend, DevOps, PM, Designer, Intern)
- Standup bingo — mark off classic standup phrases as they appear
- Speedrun mode — generate an entire week of standups in seconds
- One-click copy-to-Slack formatting
- Calendar widget to schedule your fictional productivity
- 12 unlockable achievements for the most dedicated meeting survivors
- Shareable standup cards with screenshot export
- Jira Board — draggable kanban board of your fictional tasks across sprints
- Excuse Quality Score — Lighthouse-style SVG gauges rating the believability of your standup
- Fake Changelog — version history of the generator's most corporate updates
- Pro Tier — premium excuse generation for enterprise-grade meeting survival

## Tech Stack

- **React 18** + **TypeScript**
- **Vite** — lightning-fast dev server and builds
- **Tailwind CSS** — utility-first styling
- **Framer Motion** — smooth animations and transitions
- **canvas-confetti** — celebration effects
- **html2canvas** — standup card export
- **@hello-pangea/dnd** — drag-and-drop Jira board

## Getting Started

```bash
# Clone the repository
git clone https://github.com/arnoldwender/standup-generator.git
cd standup-generator

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build

```bash
npm run build
npm run preview
```

## Verification

```bash
npm run typecheck
npm run lint
npm test
```

## Contributing

Contributions are welcome! Check out [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines on how to get involved.

## License

This project is licensed under the [MIT License](LICENSE).
